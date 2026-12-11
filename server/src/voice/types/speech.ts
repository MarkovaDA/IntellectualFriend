import type { RequestHandler } from 'express';

/** Result of speech synthesis for the client. */
export interface SynthesizedSpeech {
  /** Base64-encoded audio (WAV for Silero, raw PCM for Azure legacy). */
  audioBase64: string;
  sampleRate: number;
  /** `wav` when the payload is a full WAV file. */
  format?: 'wav' | 'pcm';
  words: string[];
  wtimes: number[];
  wdurations: number[];
  visemes: string[];
  vtimes: number[];
  vdurations: number[];
}

export interface SpeakRequestBody {
  text?: unknown;
}

export interface VoiceController {
  speak: RequestHandler;
}
