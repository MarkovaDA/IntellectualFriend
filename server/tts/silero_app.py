"""
Local Silero TTS sidecar for Russian speech.

Run once (first start downloads the model):
  pip install -r requirements.txt
  python silero_app.py

Default: http://127.0.0.1:8000
"""

from __future__ import annotations

import io
import os

import numpy as np
import soundfile as sf
import torch
from flask import Flask, jsonify, request, send_file
from silero import silero_tts

HOST = os.environ.get("SILERO_HOST", "127.0.0.1")
PORT = int(os.environ.get("SILERO_PORT", "8000"))
SAMPLE_RATE = int(os.environ.get("SILERO_SAMPLE_RATE", "24000"))
DEFAULT_SPEAKER = os.environ.get("SILERO_SPEAKER", "xenia")

app = Flask(__name__)

_model = None


def get_model():
    global _model
    if _model is None:
        print("Loading Silero TTS (v5_ru)…")
        model, _example = silero_tts(language="ru", speaker="v5_ru")
        model.to(torch.device("cpu"))
        _model = model
        print("Silero TTS ready.")
    return _model


@app.get("/health")
def health():
    return jsonify({"ok": True, "engine": "silero", "speaker": DEFAULT_SPEAKER})


@app.post("/synthesize")
def synthesize():
    payload = request.get_json(silent=True) or {}
    text = payload.get("text")
    speaker = payload.get("speaker") or DEFAULT_SPEAKER

    if not isinstance(text, str) or not text.strip():
        return jsonify({"error": "Нужен непустой текст"}), 400

    try:
        model = get_model()
        audio = model.apply_tts(
            text=text.strip(),
            speaker=speaker,
            sample_rate=SAMPLE_RATE,
        )
        samples = audio.detach().cpu().numpy().astype(np.float32)
        if samples.ndim > 1:
            samples = samples.reshape(-1)

        buffer = io.BytesIO()
        sf.write(buffer, samples, SAMPLE_RATE, format="WAV", subtype="PCM_16")
        buffer.seek(0)

        return send_file(
            buffer,
            mimetype="audio/wav",
            as_attachment=False,
            download_name="speech.wav",
        )
    except Exception as error:  # noqa: BLE001 — surface TTS errors to the API client
        return jsonify({"error": str(error)}), 500


if __name__ == "__main__":
    get_model()
    app.run(host=HOST, port=PORT, threaded=True)
