import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from pydantic import ValidationError

import recognize
import server


class WorkerTests(unittest.TestCase):
    def test_video_id_only(self):
        for value in ("https://example.org", "../clip.mp4", "A" * 12):
            with self.assertRaises(ValidationError):
                server.Request(videoId=value)

    def test_no_media_returns_without_downloading(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(server, 'LIBRARY', Path(folder)), patch.object(server, 'transcribe') as asr:
            job = server.Job("abcDEF11223")
            server.process(job)
            self.assertEqual((job.stage, job.error), ('failed', 'no_media'))
            asr.assert_not_called()
            self.assertNotIn('/frames', [route.path for route in server.app.routes])

    def test_speech_for_local_video(self):
        with tempfile.TemporaryDirectory() as folder, patch.object(server, 'LIBRARY', Path(folder)), \
             patch('av.open') as media, \
             patch.object(server, 'transcribe') as asr:
            job = server.Job("abcDEF11223")
            path = Path(folder) / (job.video_id + ".mp4")
            path.touch()
            stream = media.return_value.__enter__.return_value
            stream.duration = 2_000_000
            stream.streams.video = [True]
            stream.streams.audio = [True]
            asr.side_effect = lambda file, model, emit, progress: emit({'hanzi': '你好'})
            server.process(job)
            self.assertEqual((job.stage, job.method), ('done', 'speech'))
            self.assertEqual(asr.call_args.args[0], path)

    def test_long_pause_splits_speech_using_word_boundaries(self):
        from types import SimpleNamespace as Item
        segment = Item(words=[Item(start=1.0, end=1.4, word='你'), Item(start=1.4, end=1.8, word='好'),
                              Item(start=2.8, end=3.0, word='再见！')])
        self.assertEqual(list(recognize.utterances(segment)), [(1.0, 1.8, '你好'), (2.8, 3.0, '再见！')])
