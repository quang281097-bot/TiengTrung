"""Private queue for transcribing local audio with Whisper."""
import logging
import os
import secrets
import time
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from pathlib import Path

import av
from fastapi import Depends, FastAPI, Header, HTTPException, Query
from pydantic import BaseModel, Field

from recognize import transcribe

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

@dataclass
class Job:
    video_id: str
    stage: str = "queued"
    duration: float = 0
    seconds: float = 0
    percent: float = 0
    method: str = "speech"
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


def process(job):
    try:
        job.check()
        # Only local, owner-supplied media may be used for speech recognition.
        local = next((p for ext in ("mp4", "webm", "mkv", "mov", "wav", "m4a", "mp3")
                      if (p := LIBRARY / (job.video_id + "." + ext)).is_file()
                      and not p.is_symlink()), None)
        if not local:
            job.stage, job.error = "failed", "no_media"
            return
        job.stage = "speech"
        with av.open(str(local), options={"protocol_whitelist": "file"}) as media:
            job.duration = (media.duration or 0) / av.time_base
            if not 0 < job.duration <= MAX_SECONDS or local.stat().st_size > MAX_BYTES:
                raise ValueError("Unsupported media")
            if not media.streams.audio:
                job.stage, job.error = "failed", "no_media"
                return
        transcribe(local, os.getenv("LISTENING_WHISPER_MODEL", "small"), job.cues.append, job.progress)
        if not job.cues:
            job.stage, job.error = "failed", "no_text"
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
    # the newest matching job for any subsequent listeners.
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
