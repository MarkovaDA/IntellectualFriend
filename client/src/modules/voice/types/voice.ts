import type { VoiceCharacter } from '@/modules/voice/types/speaker';

export enum VoiceStatus {
  Idle = 'idle',
  Loading = 'loading',
  Synthesizing = 'synthesizing',
  Ready = 'ready',
  Error = 'error',
}

export interface IdleVoiceState {
  status: VoiceStatus.Idle;
}

export interface LoadingVoiceState {
  status: VoiceStatus.Loading;
  progress: number;
}

export interface SynthesizingVoiceState {
  status: VoiceStatus.Synthesizing;
}

export interface ReadyVoiceState {
  status: VoiceStatus.Ready;
}

export interface ErrorVoiceState {
  status: VoiceStatus.Error;
  message: string;
}

export type VoiceState =
  | IdleVoiceState
  | LoadingVoiceState
  | SynthesizingVoiceState
  | ReadyVoiceState
  | ErrorVoiceState;

export interface UseVoiceResult {
  voiceState: VoiceState;
  /** Synthesize English speech and play it on the speaker with lip-sync. */
  speak: (text: string) => Promise<void>;
}

export interface SpeechFormProps {
  character: VoiceCharacter | null;
  speak: (text: string) => Promise<void>;
  voiceState: VoiceState;
  /** Prefills the form; defaults to a short English greeting. */
  defaultText?: string;
}

export interface VoiceStatusMessageProps {
  voiceState: VoiceState;
}
