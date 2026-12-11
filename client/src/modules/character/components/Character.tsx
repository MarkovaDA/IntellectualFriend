import { useEffect } from 'react';
import type { ReactElement } from 'react';
import { CharacterLoadMessage } from '@/modules/character/components/LoadMessage';
import { useLoadedCharacter } from '@/modules/character/hooks/useLoadedCharacter';
import type { CharacterProps } from '@/modules/character/types/character';
import { useVoice } from '@/modules/voice';

/**
 * Renders the 3D talking character scene with a loading or error message over it.
 * Wires Web Speech via `useVoice` so the loaded model can speak (audio only).
 *
 * @param props.avatar - Model URL and its body, head and bone settings.
 * @param props.cameraView - Initial camera framing.
 * @param props.onReady - Receives the character once the model is loaded,
 * and `null` when it's disposed.
 * @param props.onVoiceReady - Receives `{ speak, voiceState }` for the loaded character,
 * and `null` when it's disposed.
 * @returns The scene container with the current load message.
 *
 * @example
 * <Character
 *   avatar={CHARACTER_MODELS.brunette}
 *   onReady={setCharacter}
 *   onVoiceReady={setVoice}
 * />
 */
export function Character({ onVoiceReady, ...loadOptions }: CharacterProps): ReactElement {
  const { containerRef, loadState, character } = useLoadedCharacter(loadOptions);
  const { speak, voiceState } = useVoice(character);

  useEffect(() => {
    if (!character) {
      onVoiceReady?.(null);
      return;
    }

    onVoiceReady?.({ speak, voiceState });
  }, [character, onVoiceReady, speak, voiceState]);

  return (
    <div className="character">
      <div ref={containerRef} className="character__scene" />
      <CharacterLoadMessage loadState={loadState} />
    </div>
  );
}
