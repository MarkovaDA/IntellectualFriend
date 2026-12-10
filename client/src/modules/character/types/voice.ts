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

export interface UseCharacterVoiceResult {
  voiceState: VoiceState;
  speak: (text: string) => Promise<void>;
}