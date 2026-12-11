import type { Gesture, Mood, TalkingCharacter } from '@/modules/character/lib/talkingCharacter';

/** Selectable option used by option groups in the sidebar. */
export interface Option<T extends string> {
  id: T;
  label: string;
}

/** Props for a titled group of selectable options. */
export interface OptionGroupProps<T extends string> {
  title: string;
  options: Option<T>[];
  selected?: T;
  disabled?: boolean;
  onSelect: (id: T) => void;
}

/** Props for the mood, gesture and camera controls panel. */
export interface CharacterControlsProps {
  character: TalkingCharacter | null;
  emotions: Option<Mood>[];
  gestures: Option<Gesture>[];
}
