import {
  DEFAULT_SILERO_SPEAKER,
  DEFAULT_SILERO_URL,
} from '@/voice/constants/silero.js';
import type { SynthesizedSpeech } from '@/voice/types/speech.js';

/**
 * Fetches WAV speech from the local Silero TTS sidecar.
 */
export class SileroSpeechService {
  private static instance: SileroSpeechService | undefined;

  private constructor() {}

  static getInstance(): SileroSpeechService {
    if (!SileroSpeechService.instance) {
      SileroSpeechService.instance = new SileroSpeechService();
    }

    return SileroSpeechService.instance;
  }

  private get baseUrl(): string {
    return process.env.SILERO_URL ?? DEFAULT_SILERO_URL;
  }

  private get speaker(): string {
    return process.env.SILERO_SPEAKER ?? DEFAULT_SILERO_SPEAKER;
  }

  /**
   * Synthesizes `text` via Silero and returns WAV as base64.
   * Lip-sync timings are empty — the client uses HeadAudio on playback.
   */
  async synthesize(text: string): Promise<SynthesizedSpeech> {
    let response: Response;

    try {
      response = await fetch(`${this.baseUrl}/synthesize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, speaker: this.speaker }),
      });
    } catch {
      throw new Error(
        'Silero TTS не запущен. В папке server/tts выполните: pip install -r requirements.txt && python silero_app.py',
      );
    }

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      throw new Error(payload?.error ?? `Silero TTS ошибка (${response.status})`);
    }

    const wav = Buffer.from(await response.arrayBuffer());

    return {
      audioBase64: wav.toString('base64'),
      sampleRate: 24_000,
      format: 'wav',
      words: [],
      wtimes: [],
      wdurations: [],
      visemes: [],
      vtimes: [],
      vdurations: [],
    };
  }
}

export const sileroSpeechService = SileroSpeechService.getInstance();
