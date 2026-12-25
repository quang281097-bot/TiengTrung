@echo off
setlocal
cd /d "%~dp0.."
chcp 65001 >nul
".venv-listening\Scripts\python.exe" -X utf8 "workers\listening\make_srt.py" %*
pause
