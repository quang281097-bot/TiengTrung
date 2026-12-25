"""Create subtitles locally. Never upload media."""
import os
import sys
from pathlib import Path
import av
from recognize import transcribe

MEDIA = Path(__file__).resolve().parents[2] / '.listening-media'
os.environ.setdefault('HF_HOME', str(MEDIA / 'hf'))
os.environ.setdefault('HF_HUB_DISABLE_SYMLINKS_WARNING', '1')


def stamp(seconds):
    minutes, rest = divmod(round(seconds * 1000), 60000)
    return f'{minutes // 60:02}:{minutes % 60:02}:{rest // 1000:02},{rest % 1000:03}'


def export(path):
    if path.suffix.lower() not in ('.mp3', '.mp4', '.m4a', '.wav', '.webm', '.mov', '.mkv', '.flac'):
        raise ValueError('Chọn tệp âm thanh hoặc video.')
    with av.open(str(path), options={'protocol_whitelist': 'file'}) as media:
        duration = (media.duration or 0) / av.time_base
        if not media.streams.audio or not 0 < duration <= 7200:
            raise ValueError('Tệp phải có âm thanh và dài tối đa 2 giờ.')
    rows = []
    print('Đang nhận diện trên máy. Lần đầu cần tải mô hình Whisper.', flush=True)
    transcribe(path, os.getenv('LISTENING_WHISPER_MODEL', 'small'), rows.append,
               lambda t: print(f'\r{min(100, t/duration*100):.0f}% · {len(rows)} câu', end='', flush=True))
    if not rows:
        raise ValueError('Không nhận diện được lời thoại tiếng Trung.')
    output = MEDIA / 'subtitles'
    output.mkdir(parents=True, exist_ok=True)
    target = output / f'{path.stem}.srt'
    version = 1
    while target.exists():
        version += 1
        target = output / f'{path.stem}-{version}.srt'
    with target.open('x', encoding='utf-8') as file:
        for i, cue in enumerate(rows, 1):
            file.write(f"{i}\n{stamp(cue['start'])} --> {stamp(cue['end'])}\n{cue['hanzi']}\n\n")
    print(f'\nĐã tạo {target}')
    return output


if __name__ == '__main__':
    paths = sys.argv[1:]
    if not paths:
        from tkinter import Tk, filedialog
        root = Tk()
        root.withdraw()
        paths = filedialog.askopenfilenames(title='Chọn tệp nghe tiếng Trung',
            filetypes=[('Audio / video', '*.mp3 *.mp4 *.m4a *.wav *.webm *.mov *.mkv *.flac')])
        root.destroy()
    for item in paths:
        folder = export(Path(item).resolve(strict=True))
    if paths:
        print('Mở https://dodotiengtrung.com/admin/listening để nhập SRT và duyệt bài.')
        if os.name == 'nt' and not sys.argv[1:]:
            os.startfile(folder)
