"""Local speech transcription and subtitle timing."""
from functools import lru_cache
import re
import subprocess

import imageio_ffmpeg
import numpy as np

HANZI = re.compile(r"[\u3400-\u9fff\uf900-\ufaff]")


@lru_cache(maxsize=1)
def speech_model(model):
    from faster_whisper import WhisperModel
    return WhisperModel(model, device="cpu", compute_type="int8", cpu_threads=4)


def utterances(segment):
    if not segment.words:
        yield segment.start, segment.end, segment.text
        return
    group = []
    for word in segment.words:
        if group and (word.start - group[-1].end >= .6 or word.end - group[0].start > 7):
            yield group[0].start, group[-1].end, ''.join(w.word for w in group)
            group = []
        group.append(word)
        if re.search(r'[。？！!?]$', word.word):
            yield group[0].start, word.end, ''.join(w.word for w in group)
            group = []
    if group:
        yield group[0].start, group[-1].end, ''.join(w.word for w in group)


def transcribe(path, model, emit, progress):
    engine = speech_model(model)
    # Decode locally to mono PCM. PyAV 19 removed the metadata_errors keyword used by Whisper.
    pcm = subprocess.check_output([
        imageio_ffmpeg.get_ffmpeg_exe(), '-nostdin', '-v', 'error', '-protocol_whitelist', 'file',
        '-i', str(path), '-vn', '-ac', '1', '-ar', '16000', '-t', '7200', '-f', 'f32le', 'pipe:1',
    ], creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0))
    segments, _ = engine.transcribe(np.frombuffer(pcm, dtype='<f4'), language="zh", vad_filter=True, beam_size=3,
                                    word_timestamps=True, condition_on_previous_text=False,
                                    initial_prompt="以下是普通话的简体中文对话。")
    last = 0
    for segment in segments:
        progress(segment.end)
        if segment.no_speech_prob >= .65:
            continue
        for start, end, text in utterances(segment):
            text = text.strip()
            start = max(start, last)
            if end > start and HANZI.search(text):
                emit(dict(start=start, end=end, hanzi=text,
                          confidence=round(1-segment.no_speech_prob, 3)))
                last = end
