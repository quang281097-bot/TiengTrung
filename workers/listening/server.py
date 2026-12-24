"""Private, single-process OCR queue. The Next.js server is the only client."""
import base64
import io
import logging
import os
import secrets
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from pathlib import Path

import numpy as np
from PIL import Image
import yt_dlp
from fastapi import Depends, FastAPI, Header, HTTPException, Query
from pydantic import BaseModel, Field

from recognize import HEIGHT, WIDTH, scan, scan_bands, transcribe

TOKEN = os.getenv("LISTENING_WORKER_TOKEN", "")
LIBRARY = Path(os.getenv("LISTENING_MEDIA_DIR", ".listening-media")).resolve()
MAX_SECONDS = 7200
MAX_BYTES = 1024 * 1024 * 1024
POOL = ThreadPoolExecutor(max_workers=1)


def authorize(authorization: str = Header(""), x_listening_worker: str = Header("")):
    if x_listening_worker != "1" or (TOKEN and not secrets.compare_digest(authorization, "Bearer " + TOKEN)):
        raise HTTPException(403)


app = FastAPI(dependencies=[Depends(authorize)], docs_url=None, redoc_url=None, openapi_url=None)


class Request(BaseModel):
    videoId: str = Field(pattern=r"^[a-zA-Z0-9_-]{11}$")
    refresh: bool = False


class Band(BaseModel):
    at: float = Field(ge=0, le=MAX_SECONDS)
    image: str = Field(min_length=4, max_length=240000)


class FrameRequest(BaseModel):
    videoId: str = Field(pattern=r"^[a-zA-Z0-9_-]{11}$")
    frames: list[Band] = Field(min_length=1, max_length=8)


def decode_bands(frames):
    last = -1
    for frame in frames:
        try:
            data = base64.b64decode(frame.image, validate=True)
            with Image.open(io.BytesIO(data), formats=["JPEG"]) as image:
                if image.size != (WIDTH, HEIGHT) or frame.at <= last or frame.at > last + 1 and last >= 0:
                    raise ValueError()
                gray = np.asarray(image.convert("L"))
        except (ValueError, OSError, Image.DecompressionBombError):
            raise HTTPException(400, "Invalid subtitle band") from None
        last = frame.at
        yield last, gray


@app.post("/frames")
def recognize_frames(request: FrameRequest):
    return dict(videoId=request.videoId, method="ocr", cues=scan_bands(decode_bands(request.frames)))


@dataclass
class Job:
    video_id: str
    stage: str = "queued"
    duration: float = 0
    seconds: float = 0
    percent: float = 0
    method: str = "ocr"
    cues: list = field(default_factory=list)
    touched: float = field(default_factory=time.monotonic)
    error: str = ""

    def check(self):
        if time.monotonic() - self.touched > 120:
            raise TimeoutError("No active listener")

    def progress(self, seconds):
        self.check()
        self.seconds = seconds
        if self.duration:
            self.percent = min(99, 100 * seconds / self.duration)


jobs: dict[str, Job] = {}


def download(job, directory):
    def report(data):
        job.check()
        total = data.get("total_bytes") or data.get("total_bytes_estimate")
        size = data.get("downloaded_bytes", 0)
        if size > MAX_BYTES:
            raise ValueError("Too large")
        if total:
            job.percent = min(100, 100 * size / total)

    def allowed(info, *, incomplete=False):
        if info.get("is_live") or (info.get("duration") or 0) > MAX_SECONDS:
            return "Only completed videos up to two hours are supported"
        if info.get("duration"):
            job.duration = info["duration"]
        return None

    opts = {
        "format": "bv[height<=720][ext=mp4]/bv[height<=720]",
        "noplaylist": True, "quiet": True, "no_warnings": True,
        "cachedir": False, "outtmpl": str(Path(directory) / "frames.%(ext)s"),
        "progress_hooks": [report], "match_filter": allowed,
        "max_filesize": MAX_BYTES, "socket_timeout": 15, "retries": 2,
        "extractor_retries": 1, "fragment_retries": 2, "skip_unavailable_fragments": False,
    }
    with yt_dlp.YoutubeDL(opts) as ydl:
        info = ydl.extract_info("https://www.youtube.com/watch?v=" + job.video_id, download=True)
        if not info or info.get("id") != job.video_id or info.get("acodec") != "none":
            raise ValueError("No video stream")
        return Path(ydl.prepare_filename(info))


def process(job):
    try:
        job.check()
        # Only local, owner-supplied media may be used for speech recognition.
        local = next((p for ext in ("mp4", "webm", "mkv", "mov", "wav", "m4a", "mp3")
                      if (p := LIBRARY / (job.video_id + "." + ext)).is_file()
                      and not p.is_symlink()), None)
        with tempfile.TemporaryDirectory(prefix="dodo-listening-") as directory:
            job.stage = "download"
            path = local or download(job, directory)
            if not path.is_file():
                raise ValueError("No video")
            if local:
                import av
                with av.open(str(path), options={"protocol_whitelist": "file"}) as media:
                    job.duration = (media.duration or 0) / av.time_base
                    if not 0 < job.duration <= MAX_SECONDS or path.stat().st_size > MAX_BYTES:
                        raise ValueError("Unsupported media")
                    has_video = bool(media.streams.video)
                    has_audio = bool(media.streams.audio)
            if not local or has_video:
                job.percent = 0
                job.stage = "ocr"
                elapsed = scan(path, MAX_SECONDS, job.cues.append, job.progress)
                if not elapsed or elapsed + 2 < job.duration:
                    raise ValueError("Incomplete video")
                job.duration = elapsed
            if not job.cues and local and has_audio:
                job.percent = job.seconds = 0
                job.method = job.stage = "speech"
                transcribe(path, os.getenv("LISTENING_WHISPER_MODEL", "small"), job.cues.append, job.progress)
            if not job.cues:
                job.error = "no_text"
                job.stage = "failed"
                return
            job.percent = 100
            job.stage = "done"
    except Exception as exc:
        logging.warning("Listening failed at %s (%s)", job.stage, type(exc).__name__)
        job.error = job.stage
        job.stage = "failed"


@app.post("/jobs")
async def start(request: Request):
    now = time.monotonic()
    # A refresh may leave older results available to existing pollers. Reuse
    # the newest matching scan for any subsequent listeners.
    reusable = None
    for key, job in list(jobs.items()):
        if job.stage in ("done", "failed") and now - job.touched > 900:
            del jobs[key]
        elif job.video_id == request.videoId and job.stage != "failed" and not (
            request.refresh and job.stage == "done"
        ):
            reusable = key
    if reusable:
        jobs[reusable].touched = now
        return {"id": reusable}
    if sum(j.stage not in ("failed", "done") for j in jobs.values()) >= 4:
        raise HTTPException(429)
    key = secrets.token_hex(16)
    jobs[key] = Job(request.videoId)
    POOL.submit(process, jobs[key])
    return {"id": key}


@app.get("/jobs/{key}")
async def status(key: str, offset: int = Query(0, ge=0)):
    job = jobs.get(key)
    if not job:
        raise HTTPException(404)
    job.touched = time.monotonic()
    stage = job.stage
    count = len(job.cues)
    return dict(videoId=job.video_id, stage=stage, method=job.method, error=job.error,
                duration=job.duration, seconds=job.seconds, percent=int(job.percent),
                count=count, cues=job.cues[offset:min(offset+50, count)])
