import type { RefObject } from 'react';
import type {
  AvatarOptions,
  CameraView,
  TalkingCharacter,
} from '@/modules/character/lib/talkingCharacter';

export type CharacterModelId = 'brunette' | 'avaturn' | 'avatarSdk' | 'vroid' | 'mpfb';

export enum LoadStatus {
  Loading = 'loading',
  Ready = 'ready',
  Error = 'error',
}

export interface LoadingState {
  status: LoadStatus.Loading;
  progress: number;
}

export interface ReadyState {
  status: LoadStatus.Ready;
}

export interface ErrorState {
  status: LoadStatus.Error;
  message: string;
}

export type LoadState = LoadingState | ReadyState | ErrorState;

export interface UseTalkingCharacterOptions {
  avatar: AvatarOptions;
  cameraView?: CameraView;
  onReady?: (character: TalkingCharacter | null) => void;
}

export interface UseTalkingCharacterResult {
  containerRef: RefObject<HTMLDivElement | null>;
  loadState: LoadState;
}

export type CharacterProps = UseTalkingCharacterOptions;

export interface CharacterLoadMessageProps {
  loadState: LoadState;
}

export interface CharacterControlsProps {
  character: TalkingCharacter | null;
}

export interface CharacterScreenProps {
  title: string;
}
