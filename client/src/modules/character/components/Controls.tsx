import { useState } from 'react';
import type { ReactElement } from 'react';
import { OptionGroup } from '@/modules/character/components/OptionGroup';
import {
  DEFAULT_CAMERA_VIEW,
  DEFAULT_MOOD,
  GESTURE_DURATION_SECONDS,
} from '@/modules/character/constants/character';
import {
  CAMERA_VIEW_OPTIONS,
  GESTURE_OPTIONS,
  MOOD_OPTIONS,
} from '@/modules/character/constants/controls';
import type { CameraView, Gesture, Mood } from '@/modules/character/lib/talkingCharacter';
import type { CharacterControlsProps } from '@/modules/character/types/character';

/**
 * Panel for controlling the character's mood, gestures and camera framing.
 *
 * @param props.character - Loaded character, or `null` while it's loading.
 * The controls are disabled until the character is ready.
 * @returns Groups of mood, gesture and camera buttons.
 *
 * @example
 * <CharacterControls character={character} />
 */
export function CharacterControls({ character }: CharacterControlsProps): ReactElement {
  const [mood, setMood] = useState<Mood>(DEFAULT_MOOD);
  const [cameraView, setCameraView] = useState<CameraView>(DEFAULT_CAMERA_VIEW);
  const isDisabled = character === null;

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
        options={MOOD_OPTIONS}
        selected={mood}
        disabled={isDisabled}
        onSelect={changeMood}
      />

      <OptionGroup
        title="Жест"
        options={GESTURE_OPTIONS}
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
