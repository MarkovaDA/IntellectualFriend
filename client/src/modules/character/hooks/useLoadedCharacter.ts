import { useEffect, useRef, useState } from 'react';
import {
  AVATAR_OPTIONS,
  DEFAULT_CAMERA_VIEW,
  INITIAL_LOAD_STATE,
  SCENE_OPTIONS,
} from '@/modules/character/constants/character';
import { TalkingCharacter } from '@/modules/character/lib/talkingCharacter';
import { LoadStatus, type LoadState } from '@/modules/character/types/loadStatus';
import type {
  UseLoadedCharacterOptions,
  UseLoadedCharacterResult,
} from '@/modules/character/types/loadedCharacter';
import { getErrorMessage } from '@/modules/character/utils/getErrorMessage';

/**
 * Creates a 3D talking character inside the container and loads its model.
 *
 * The scene is created once per `avatar` and disposed on unmount or when `avatar` changes,
 * so `avatar` should be a stable object, for example one of `CHARACTER_MODELS`.
 *
 * @param options.avatar - Model URL and its body, head and bone settings.
 * @param options.cameraView - Initial camera framing. Later changes should go through
 * `character.setView`, so the scene isn't recreated.
 * @param options.onReady - Receives the character once the model is loaded,
 * and `null` when it's disposed.
 * @returns `containerRef` to attach to the scene container, and the model `loadState`.
 *
 * @example
 * const { containerRef, loadState } = useLoadedCharacter({ avatar, onReady: setCharacter });
 * return <div ref={containerRef} />;
 */
export function useLoadedCharacter({
  avatar,
  cameraView = DEFAULT_CAMERA_VIEW,
  onReady,
}: UseLoadedCharacterOptions): UseLoadedCharacterResult {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialCameraViewRef = useRef(cameraView);
  const [loadState, setLoadState] = useState<LoadState>(INITIAL_LOAD_STATE);
  const [character, setCharacter] = useState<TalkingCharacter | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    let isDisposed = false;

    const nextCharacter = new TalkingCharacter(container, {
      ...SCENE_OPTIONS,
      cameraView: initialCameraViewRef.current,
    });

    nextCharacter
      .showAvatar({ ...AVATAR_OPTIONS, ...avatar }, (event) => {
        if (!isDisposed && event.lengthComputable) {
          setLoadState({
            status: LoadStatus.Loading,
            progress: Math.round((event.loaded / event.total) * 100),
          });
        }
      })
      .then(
        () => {
          if (isDisposed) {
            return;
          }

          setLoadState({ status: LoadStatus.Ready });
          setCharacter(nextCharacter);
          onReady?.(nextCharacter);
        },
        (error: unknown) => {
          if (isDisposed) {
            return;
          }

          setLoadState({
            status: LoadStatus.Error,
            message: getErrorMessage(error),
          });
        },
      );

    return () => {
      isDisposed = true;
      setCharacter(null);
      onReady?.(null);
      nextCharacter.dispose();
    };
  }, [avatar, onReady]);

  return { containerRef, loadState, character };
}
