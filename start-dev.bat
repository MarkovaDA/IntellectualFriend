@echo off
cd /d "%~dp0"
start "IntellectualFriend-dev" cmd /k "npm.cmd run dev"
start "IntellectualFriend-tts" cmd /k "cd /d server\tts && (if exist .venv\Scripts\activate.bat (call .venv\Scripts\activate.bat) else (echo Create venv first: python -m venv .venv && pause)) && python silero_app.py"
