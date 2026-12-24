"""Read subtitle bands from frames. Never identify a lesson by its title or ID."""
from functools import lru_cache
from threading import Lock
import re
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np

FPS = 5
WIDTH = 960
HEIGHT = 156
HANZI = re.compile(r"[\u3400-\u9fff\uf900-\ufaff]")
cv2.setNumThreads(1)
ocr_lock = Lock()


@lru_cache(maxsize=1)
def recognizer():
    from rapidocr_onnxruntime import RapidOCR
    return RapidOCR(intra_op_num_threads=2, inter_op_num_threads=1, use_cls=False)


def frames(path, limit):
    # Scale proportionally before cropping the lower third. Decode video only.
    filters = (f"fps={FPS},scale={WIDTH}:-2,pad=iw:max(ih\\,{HEIGHT}):0:0,"
               f"crop={WIDTH}:{HEIGHT}:0:ih-{HEIGHT},format=gray")
    args = [imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-nostdin",
            "-protocol_whitelist", "file,pipe", "-i", str(path), "-an", "-t", str(limit),
            "-vf", filters, "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1"]
    with subprocess.Popen(args, stdout=subprocess.PIPE) as proc:
        try:
            while raw := proc.stdout.read(WIDTH * HEIGHT):
                if len(raw) != WIDTH * HEIGHT:
                    raise ValueError("Incomplete frame")
                yield np.frombuffer(raw, np.uint8).reshape(HEIGHT, WIDTH)
            if proc.wait() != 0:
                raise ValueError("Cannot decode frames")
        finally:
            if proc.poll() is None:
                proc.kill()


def subtitle_mask(gray):
    # White/yellow lettering with a dark outline or shadow. Thin strokes
    # persist at the same coordinates while the background moves.
    return cv2.bitwise_and(cv2.inRange(gray, 207, 255),
                           cv2.inRange(cv2.erode(gray, np.ones((7, 7), np.uint8)), 0, 108))


def same_line(a, b):
    common = cv2.countNonZero(cv2.bitwise_and(a, b))
    return common >= 0.60 * max(cv2.countNonZero(a), cv2.countNonZero(b), 1)


def read_band(gray, mask):
    # Find horizontal runs of text strokes. Exclude channel bugs near the edges.
    joined = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((6, 16), np.uint8))
    boxes = cv2.connectedComponentsWithStats(joined, connectivity=8)[2][1:]
    regions = []
    for x, y, w, h, area in boxes:
        if not (12 <= h <= 72 and w >= 13 and area > 95 and abs(x+w/2-WIDTH/2) < WIDTH*.25):
            continue
        if cv2.countNonZero(mask[y:y+h, x:x+w]) < w*h*.065:
            continue
        regions.append((int(y), int(x), int(w), int(h)))
    if not regions:
        return None
    # OCR the centre-aligned subtitle row, including spaces between words.
    y, x, w, h = max(regions, key=lambda b: b[2] - abs(b[1]+b[2]/2-WIDTH/2))
    if abs(x+w/2-WIDTH/2) > max(65, w*.65):
        return None
    row = [b for b in regions if abs(b[0]+b[3]/2-y-h/2) < h*.55]
    left = min(b[1] for b in row)
    right = max(b[1]+b[2] for b in row)
    crop = gray[max(0, y-5):y+h+5, max(0, left-6):right+6]
    with ocr_lock:
        result, _ = recognizer()(cv2.cvtColor(crop, cv2.COLOR_GRAY2BGR), use_det=False, use_cls=False)
    if not result:
        return None
    text, score = result[0]
    text = text.strip()
    if score < .72 or not HANZI.search(text):
        return None
    return text, round(float(score), 3), y, h


def scan_bands(samples):
    """Group adjacent tab samples by mask, retaining the actual player clock."""
    cues = []
    previous = None
    for at, gray in samples:
        mask = subtitle_mask(gray)
        mask[:, :65] = 0
        mask[:, -65:] = 0
        if previous is not None and same_line(previous, mask) and cues:
            cues[-1]["end"] = at + 1/FPS
            continue
        previous = None
        if cues:
            cues[-1]["end"] = min(at, cues[-1]["end"])
        if cv2.countNonZero(mask) < 40:
            continue
        result = read_band(gray, mask)
        if result:
            text, confidence, _, _ = result
            previous = mask
            if cues and cues[-1]["hanzi"] == text and at - cues[-1]["end"] <= .45:
                cues[-1]["end"] = at + 1/FPS
            else:
                cues.append(dict(start=at, end=at + 1/FPS, hanzi=text, confidence=confidence))
    return cues


def scan(path, duration, emit, progress):
    previous = None
    start = 0
    count = 0
    last = None
    bands = []
    top, bottom = 0, HEIGHT

    def flush(end):
        nonlocal last, top, bottom
        if previous is None or end-start < 2:
            return
        result = read_band(sample, previous)
        if not result:
            return
        text, confidence, y, h = result
        # Learn a narrower subtitle band to suppress scene changes behind short words.
        if confidence >= .9 and len(text) >= 3:
            bands.append((y, y+h))
            if len(bands) >= 3:
                y0, y1 = np.median(bands[-16:], axis=0)
                top, bottom = max(0, int(y0)-6), min(HEIGHT, int(y1)+6)
        if last and last['hanzi'] == text and start/FPS - last['end'] <= .5:
            last['end'] = end/FPS
            return
        if last:
            emit(last)
        last = dict(start=start/FPS, end=end/FPS, hanzi=text, confidence=confidence)

    for i, gray in enumerate(frames(path, duration)):
        if i % FPS == 0:
            progress(i/FPS)
        mask = subtitle_mask(gray)
        mask[:top] = 0
        mask[bottom:] = 0
        mask[:, :65] = 0
        mask[:, -65:] = 0
        count = i+1
        if previous is not None and same_line(previous, mask):
            continue
        flush(i)
        previous, sample, start = mask, gray, i
    flush(count)
    if last:
        emit(last)
    return count/FPS


def transcribe(path, model, emit, progress):
    from faster_whisper import WhisperModel
    engine = WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=4)
    segments, _ = engine.transcribe(str(path), language="zh", vad_filter=True, beam_size=3,
                                    condition_on_previous_text=False)
    for segment in segments:
        progress(segment.end)
        text = segment.text.strip()
        if segment.end > segment.start and HANZI.search(text) and segment.no_speech_prob < .65:
            emit(dict(start=segment.start, end=segment.end, hanzi=text,
                      confidence=round(1-segment.no_speech_prob, 3)))
