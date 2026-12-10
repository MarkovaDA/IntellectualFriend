import type { CameraView, Gesture, Mood } from '@/modules/character/lib/talkingCharacter';
import type { CharacterModelId } from '@/modules/character/types/character';
import type { Option } from '@/modules/character/types/controls';

export const CHARACTER_MODEL_OPTIONS: Option<CharacterModelId>[] = [
  { id: 'brunette', label: 'Брюнетка' },
  { id: 'avaturn', label: 'Avaturn' },
  { id: 'avatarSdk', label: 'AvatarSDK' },
  { id: 'vroid', label: 'Аниме' },
  { id: 'mpfb', label: 'MakeHuman' },
];

export const MOOD_OPTIONS: Option<Mood>[] = [
  { id: 'neutral', label: 'Спокойствие' },
  { id: 'happy', label: 'Радость' },
  { id: 'sad', label: 'Грусть' },
  { id: 'angry', label: 'Злость' },
  { id: 'fear', label: 'Страх' },
  { id: 'love', label: 'Нежность' },
];

export const GESTURE_OPTIONS: Option<Gesture>[] = [
  { id: 'handup', label: 'Помахать' },
  { id: 'thumbup', label: 'Класс' },
  { id: 'shrug', label: 'Пожать плечами' },
  { id: 'namaste', label: 'Намасте' },
];

export const CAMERA_VIEW_OPTIONS: Option<CameraView>[] = [
  { id: 'head', label: 'Голова' },
  { id: 'upper', label: 'По плечи' },
  { id: 'mid', label: 'По пояс' },
  { id: 'full', label: 'В полный рост' },
];
