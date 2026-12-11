/**
 * Character model for the voice hook.
 * Only the audio context is required for playback.
 *
 * `TalkingCharacter` satisfies this structurally.
 */
export interface VoiceCharacter {
  /** Browser audio context used for playback. */
  readonly audioCtx: AudioContext;
}
