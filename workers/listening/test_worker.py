import base64
import io
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np
from fastapi import HTTPException
from PIL import Image
from pydantic import ValidationError

import recognize
import server


class WorkerTests(unittest.TestCase):
    @staticmethod
    def band(width=960):
        buf = io.BytesIO()
        gray = np.zeros((156, width), dtype=np.uint8)
        gray[50:90, 400:440] = 255
        Image.fromarray(gray).save(buf, "JPEG")
        return base64.b64encode(buf.getvalue()).decode()

    def test_tab_times_and_grouping(self):
        frames = [server.Band(at=t, image=self.band()) for t in (7.6, 7.8, 8.0)]
        request = server.FrameRequest(videoId="abcDEF11223", frames=frames)
        with patch.object(recognize, "read_band", return_value=("你好", .95, 50, 40)) as read:
            result = server.recognize_frames(request)
        self.assertEqual(result["videoId"], request.videoId)
        self.assertEqual(result["cues"], [dict(start=7.6, end=8.2, hanzi="你好", confidence=.95)])
        read.assert_called_once()

    def test_reject_invalid_bands(self):
        valid = server.Band(at=2, image=self.band())
        for frames in ([server.Band(at=1, image="!!!!")], [server.Band(at=1, image=self.band(950))],
                       [valid, valid]):
            with self.assertRaises(HTTPException):
                list(server.decode_bands(frames))
        for frames in ([], [valid]*9):
            with self.assertRaises(ValidationError):
                server.FrameRequest(videoId="abcDEF11223", frames=frames)

    def test_video_id_only(self):
        for value in ("https://example.org", "../clip.mp4", "A" * 12):
            with self.assertRaises(ValidationError):
                server.Request(videoId=value)

    def test_grouping_and_timings(self):
        a = np.zeros((156, 960), dtype=np.uint8)
        b = a.copy()
        a[50:90, 400:440] = 255
        b[50:90, 500:540] = 255
        samples = [a]*5 + [b]*4
        cues = []
        with patch.object(recognize, "frames", return_value=samples), \
             patch.object(recognize, "read_band", side_effect=[("你好", .94, 50, 40), ("再见", .91, 50, 40)]):
            recognize.scan(None, 10, cues.append, lambda _: None)
        self.assertEqual([(c['start'], c['end']) for c in cues], [(0, 1), (1, 1.8)])

    def test_no_audio_download_when_text_is_missing(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(server, 'LIBRARY', Path(folder)), \
             patch.object(server, 'download', return_value=Path(__file__)), \
             patch.object(server, 'scan', return_value=12), patch.object(server, 'transcribe') as asr:
            job = server.Job("abcDEF11223")
            server.process(job)
            self.assertEqual(job.error, 'no_text')
            asr.assert_not_called()

    def test_speech_fallback_uses_local_audio(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(server, 'LIBRARY', Path(folder)), \
             patch('av.open') as media, patch.object(server, 'download') as remote, \
             patch.object(server, 'transcribe') as asr:
            job = server.Job("abcDEF11223")
            path = Path(folder) / (job.video_id + ".wav")
            path.touch()
            stream = media.return_value.__enter__.return_value
            stream.duration = 2_000_000
            stream.streams.video = []
            stream.streams.audio = [True]
            asr.side_effect = lambda file, model, emit, progress: emit({'hanzi': '你好'})
            server.process(job)
            self.assertEqual((job.stage, job.method), ('done', 'speech'))
            self.assertEqual(asr.call_args.args[0], path)
            remote.assert_not_called()
