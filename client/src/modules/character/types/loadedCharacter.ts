import type { RefObject } from 'react';
import type {
  AvatarOptions,
  CameraView,
  TalkingCharacter,
} from '@/modules/character/lib/talkingCharacter';
import type { LoadState } from '@/modules/character/types/loadStatus';

/** Options passed into `useLoadedCharacter` to build the scene and load an avatar. */
export interface UseLoadedCharacterOptions {
  avatar: AvatarOptions;
  cameraView?: CameraView;
  onReady?: (character: TalkingCharacter | null) => void;
}

/** Values returned by `useLoadedCharacter`: scene container, model and load state. */
export interface UseLoadedCharacterResult {
  containerRef: RefObject<HTMLDivElement | null>;
  loadState: LoadState;
  character: TalkingCharacter | null;
}
