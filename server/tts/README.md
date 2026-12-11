# Silero TTS (локальный русский голос)

Бесплатный офлайн-синтез речи для модуля `voice`.

## Установка

```powershell
cd server/tts
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

Первый запуск скачает модель (нужен интернет).

## Запуск

```powershell
python silero_app.py
```

Сервис слушает `http://127.0.0.1:8000`.

Голос по умолчанию: `xenia` (можно сменить через `SILERO_SPEAKER`).

Из корня проекта:

```powershell
npm run dev:tts
```
