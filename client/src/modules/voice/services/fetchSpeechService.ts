import type { SynthesizedSpeechResponse } from '@/modules/voice/types/speech';

const API_PATH = '/api/voice/speak';

/**
 * Loads synthesized speech from the server (Silero via Node proxy).
 */
export class FetchSpeechService {
  private static instance: FetchSpeechService | undefined;

  private constructor() {}

  static getInstance(): FetchSpeechService {
    if (!FetchSpeechService.instance) {
      FetchSpeechService.instance = new FetchSpeechService();
    }

    return FetchSpeechService.instance;
  }

  /**
   * Asks the server to synthesize `text` with Silero.
   *
   * @throws When the response is not ok or the payload is invalid.
   */
  async synthesize(text: string, signal?: AbortSignal): Promise<SynthesizedSpeechResponse> {
    let response: Response;

    try {
      response = await fetch(API_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal,
      });
    } catch {
      throw new Error(
        'Не удалось связаться с сервером (npm run dev). Для голоса также нужен Silero: python server/tts/silero_app.py',
      );
    }

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        isErrorPayload(data) && typeof data.error === 'string' && data.error.trim() !== ''
          ? data.error
          : `Не удалось синтезировать речь (код ${response.status}). Проверьте, что запущены npm run dev и Silero.`;
      throw new Error(message);
    }

    if (!isSynthesizedSpeechResponse(data)) {
      throw new Error('Сервер вернул некорректные данные озвучки');
    }

    return data;
  }
}

export const fetchSpeechService = FetchSpeechService.getInstance();

function isErrorPayload(value: unknown): value is { error?: string } {
  return typeof value === 'object' && value !== null;
}

function isSynthesizedSpeechResponse(value: unknown): value is SynthesizedSpeechResponse {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return typeof candidate.audioBase64 === 'string' && typeof candidate.sampleRate === 'number';
}
