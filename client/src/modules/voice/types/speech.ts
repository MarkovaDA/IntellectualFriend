/** Response from `POST /api/voice/speak`. */
export interface SynthesizedSpeechResponse {
  audioBase64: string;
  sampleRate: number;
  format?: 'wav' | 'pcm';
  words: string[];
  wtimes: number[];
  wdurations: number[];
  visemes: string[];
  vtimes: number[];
  vdurations: number[];
}
