import { useEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import { Character } from '@/modules/character/components/Character';
import { CharacterControls } from '@/modules/character/components/Controls';
import { CharacterInfo } from '@/modules/character/components/Info';
import { OptionGroup } from '@/modules/character/components/OptionGroup';
import {
  CHARACTER_MODELS,
  DEFAULT_CHARACTER_MODEL_ID,
} from '@/modules/character/constants/character';
import { CHARACTER_MODEL_OPTIONS } from '@/modules/character/constants/controls';
import { useCharacterInfo } from '@/modules/character/hooks/useCharacterInfo';
import type { TalkingCharacter } from '@/modules/character/lib/talkingCharacter';
import type { CharacterModelId, CharacterScreenProps } from '@/modules/character/types/character';
import { LoadStatus } from '@/modules/character/types/loadStatus';
import { INITIAL_VOICE_STATE, SpeechForm, type UseVoiceResult } from '@/modules/voice';
import {
  ResizableSidebar,
  SIDEBAR_DEFAULT_WIDTH,
  type ResizableSidebarState,
} from '@/shared/sidebar';
import '@/modules/character/styles/character.css';

/**
 * Full character screen: the 3D scene and a drag-resizable sidebar with
 * hero info, speech, the model picker and the controls.
 *
 * Keeps the loaded character so the sidebar can drive it. Switching the model
 * remounts the scene and the controls, so their state starts fresh for the new character.
 * Character details, emotions and gestures are loaded from the server for the selected model.
 *
 * @param props.title - Heading shown at the top of the sidebar.
 * @returns The scene and a sidebar that can be dragged open or shut by its arrow.
 *
 * @example
 * <CharacterScreen title="Твой интеллектуальный друг" />
 */
export function CharacterScreen({ title }: CharacterScreenProps): ReactElement {
  const [modelId, setModelId] = useState<CharacterModelId>(DEFAULT_CHARACTER_MODEL_ID);
  const [character, setCharacter] = useState<TalkingCharacter | null>(null);
  const [voice, setVoice] = useState<UseVoiceResult | null>(null);
  const [sidebarState, setSidebarState] = useState<ResizableSidebarState>({
    width: SIDEBAR_DEFAULT_WIDTH,
    isDragging: false,
    isOpen: true,
  });
  const { info, status, message } = useCharacterInfo(modelId);
  const toldAboutSelfForModelRef = useRef<CharacterModelId | null>(null);

  const screenClassName = [
    'character-screen',
    sidebarState.isOpen ? 'character-screen--sidebar-open' : '',
    sidebarState.isDragging ? 'character-screen--sidebar-dragging' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const speak = voice?.speak ?? (async () => undefined);
  const voiceState = voice?.voiceState ?? INITIAL_VOICE_STATE;

  useEffect(() => {
    const biography = info.biography.trim();

    if (
      !character ||
      !voice ||
      status !== LoadStatus.Ready ||
      biography === '' ||
      toldAboutSelfForModelRef.current === modelId
    ) {
      return;
    }

    toldAboutSelfForModelRef.current = modelId;
    void speak(biography);
  }, [character, voice, status, info.biography, modelId, speak]);

  return (
    <div className={screenClassName}>
      <Character
        key={modelId}
        avatar={CHARACTER_MODELS[modelId]}
        onReady={setCharacter}
        onVoiceReady={setVoice}
      />

      <ResizableSidebar onStateChange={setSidebarState}>
        <h1 className="character-screen__title">{title}</h1>
        <CharacterInfo info={info} status={status} errorMessage={message} />
        <SpeechForm
          key={modelId}
          character={character}
          speak={speak}
          voiceState={voiceState}
          defaultText={info.biography}
        />
        <OptionGroup
          title="Модель"
          options={CHARACTER_MODEL_OPTIONS}
          selected={modelId}
          onSelect={setModelId}
        />

        <CharacterControls
          key={modelId}
          character={character}
          emotions={info.emotions}
          gestures={info.gestures}
        />
      </ResizableSidebar>
    </div>
  );
}
