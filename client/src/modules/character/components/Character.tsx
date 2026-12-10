import type { ReactElement } from 'react';
import { CharacterLoadMessage } from '@/modules/character/components/CharacterLoadMessage';
import { useTalkingCharacter } from '@/modules/character/hooks/useTalkingCharacter';
import type { CharacterProps } from '@/modules/character/types/character';

/**
 * Renders the 3D talking character scene with a loading or error message over it.
 *
 * @param props.avatar - Model URL and its body, head and bone settings.
 * @param props.cameraView - Initial camera framing.
 * @param props.onReady - Receives the character once the model is loaded,
 * and `null` when it's disposed.
 * @returns The scene container with the current load message.
 *
 * @example
 * <Character avatar={CHARACTER_MODELS.brunette} onReady={setCharacter} />
 */
export function Character(props: CharacterProps): ReactElement {
  const { containerRef, loadState } = useTalkingCharacter(props);

  return (
    <div className="character">
      <div ref={containerRef} className="character__scene" />
      <CharacterLoadMessage loadState={loadState} />
    </div>
  );
}
