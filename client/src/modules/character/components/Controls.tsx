import { useState } from 'react';
import type { ReactElement } from 'react';
import { OptionGroup } from '@/modules/character/components/OptionGroup';
import {
  DEFAULT_CAMERA_VIEW,
  DEFAULT_MOOD,
  GESTURE_DURATION_SECONDS,
} from '@/modules/character/constants/character';
import { CAMERA_VIEW_OPTIONS } from '@/modules/character/constants/controls';
import type { CameraView, Gesture, Mood } from '@/modules/character/lib/talkingCharacter';
import type { CharacterControlsProps } from '@/modules/character/types/controls';

/**
 * Panel for controlling the character's mood, gestures and camera framing.
 *
 * Mood and gesture buttons come from the character profile on the server,
 * so each model can expose its own set of emotions and gestures.
 *
 * @param props.character - Loaded character, or `null` while it's loading.
 * The controls are disabled until the character is ready.
 * @param props.emotions - Emotion options for the selected character.
 * @param props.gestures - Gesture options for the selected character.
 * @returns Groups of mood, gesture and camera buttons.
 *
 * @example
 * <CharacterControls
 *   character={character}
 *   emotions={info.emotions}
 *   gestures={info.gestures}
 * />
 */
export function CharacterControls({
  character,
  emotions,
  gestures,
}: CharacterControlsProps): ReactElement {
  const [mood, setMood] = useState<Mood>(DEFAULT_MOOD);
  const [cameraView, setCameraView] = useState<CameraView>(DEFAULT_CAMERA_VIEW);
  const isDisabled = character === null;
  const selectedMood = emotions.some((emotion) => emotion.id === mood)
    ? mood
    : (emotions[0]?.id ?? DEFAULT_MOOD);

  function changeMood(nextMood: Mood) {
    character?.setMood(nextMood);
    setMood(nextMood);
  }

  function playGesture(gesture: Gesture) {
    character?.playGesture(gesture, GESTURE_DURATION_SECONDS);
  }

  function changeCameraView(nextCameraView: CameraView) {
    character?.setView(nextCameraView);
    setCameraView(nextCameraView);
  }

  return (
    <div className="character-controls">
      <OptionGroup
        title="Эмоция"
        options={emotions}
        selected={selectedMood}
        disabled={isDisabled}
        onSelect={changeMood}
      />

      <OptionGroup
        title="Жест"
        options={gestures}
        disabled={isDisabled}
        onSelect={playGesture}
      />

      <OptionGroup
        title="Камера"
        options={CAMERA_VIEW_OPTIONS}
        selected={cameraView}
        disabled={isDisabled}
        onSelect={changeCameraView}
      />
    </div>
  );
}
