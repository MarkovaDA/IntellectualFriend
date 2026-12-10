import { useState } from 'react';
import type { ReactElement } from 'react';
import { Character } from '@/modules/character/components/Character';
import { CharacterControls } from '@/modules/character/components/CharacterControls';
import { OptionGroup } from '@/modules/character/components/OptionGroup';
import {
  CHARACTER_MODELS,
  DEFAULT_CHARACTER_MODEL_ID,
} from '@/modules/character/constants/character';
import { CHARACTER_MODEL_OPTIONS } from '@/modules/character/constants/controls';
import type { TalkingCharacter } from '@/modules/character/lib/talkingCharacter';
import type { CharacterModelId, CharacterScreenProps } from '@/modules/character/types/character';
import '@/modules/character/styles/character.css';

/**
 * Full character screen: the 3D scene and a sidebar with the model picker and the controls.
 *
 * Keeps the loaded character so the sidebar can drive it. Switching the model
 * remounts the scene and the controls, so their state starts fresh for the new character.
 *
 * @param props.title - Heading shown at the top of the sidebar.
 * @returns The scene and the sidebar side by side.
 *
 * @example
 * <CharacterScreen title="Intellectual Friend" />
 */
export function CharacterScreen({ title }: CharacterScreenProps): ReactElement {
  const [modelId, setModelId] = useState<CharacterModelId>(DEFAULT_CHARACTER_MODEL_ID);
  const [character, setCharacter] = useState<TalkingCharacter | null>(null);

  return (
    <div className="character-screen">
      <Character key={modelId} avatar={CHARACTER_MODELS[modelId]} onReady={setCharacter} />

      <aside className="character-screen__sidebar">
        <h1 className="character-screen__title">{title}</h1>
        <OptionGroup
          title="Модель"
          options={CHARACTER_MODEL_OPTIONS}
          selected={modelId}
          onSelect={setModelId}
        />

        <CharacterControls key={modelId} character={character} />
      </aside>
    </div>
  );
}
