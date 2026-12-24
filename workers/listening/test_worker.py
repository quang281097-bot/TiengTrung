import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np
from pydantic import ValidationError

import recognize
import server


class WorkerTests(unittest.TestCase):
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
