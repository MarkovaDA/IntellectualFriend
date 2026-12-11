import type { Gesture, Mood } from '@/modules/character/lib/talkingCharacter';
import type { Option } from '@/modules/character/types/controls';
import type { LoadStatus } from '@/modules/character/types/loadStatus';
import type { UseLoadedCharacterOptions } from '@/modules/character/types/loadedCharacter';

export type CharacterModelId = 'brunette' | 'avatarSdk' | 'vroid' | 'mpfb';

/** Emotion option for the controls panel, loaded with the character profile. */
export type CharacterEmotion = Option<Mood>;

/** Gesture option for the controls panel, loaded with the character profile. */
export type CharacterGesture = Option<Gesture>;

/** Profile details shown in the character sidebar and returned by the API. */
export interface CharacterInfo {
  name: string;
  profession: string;
  city: string;
  biography: string;
  habits: string[];
  hobbies: string[];
  interests: string[];
  emotions: CharacterEmotion[];
  gestures: CharacterGesture[];
}

/** Props for the `CharacterInfo` sidebar card. */
export interface CharacterInfoProps {
  info?: CharacterInfo;
  status?: LoadStatus;
  errorMessage?: string;
}

/** Result of `useCharacterInfo`: loaded profile and request status. */
export interface UseCharacterInfoResult {
  info: CharacterInfo;
  status: LoadStatus;
  message?: string;
}

/** Props for the 3D character scene component. */
export type CharacterProps = UseLoadedCharacterOptions;

/** Props for the full character screen layout. */
export interface CharacterScreenProps {
  title: string;
}
