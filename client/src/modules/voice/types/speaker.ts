/**
 * Audio payload for lip-synced playback.
 * Matches the shape expected by TalkingHead.speakAudio.
 */
export interface SpeakAudioData {
  audio: AudioBuffer;
  words: string[];
  wtimes: number[];
  wdurations: number[];
  visemes?: string[];
  vtimes?: number[];
  vdurations?: number[];
}

/**
 * Character model for the voice hook.
 * Only the properties voice needs — keeps `modules/voice` free of `modules/character`.
 *
 * `TalkingCharacter` satisfies this structurally.
 */
export interface VoiceCharacter {
  /** Browser audio context used by HeadTTS and playback. */
  readonly audioCtx: AudioContext;
  /** Play synthesized audio with lip-sync on the 3D character. */
  speakAudio(
    audio: SpeakAudioData,
    options?: Record<string, unknown> | null,
  ): void;
}
