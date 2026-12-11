import {
  DEFAULT_GESTURE_OPTIONS,
  DEFAULT_MOOD_OPTIONS,
} from '@/modules/character/constants/controls';
import type {
  AvatarOptions,
  CameraView,
  Mood,
  TalkingCharacterOptions,
} from '@/modules/character/lib/talkingCharacter';
import type { CharacterInfo, CharacterModelId } from '@/modules/character/types/character';
import { LoadStatus, type LoadState } from '@/modules/character/types/loadStatus';

export const DEFAULT_CAMERA_VIEW: CameraView = 'full';

export const DEFAULT_MOOD: Mood = 'neutral';

export const GESTURE_DURATION_SECONDS = 3;

export const SCENE_OPTIONS: TalkingCharacterOptions = {
  lipsyncModules: ['en'],
  cameraRotateEnable: true,
};

export const AVATAR_OPTIONS: Omit<AvatarOptions, 'url'> = {
  avatarMood: DEFAULT_MOOD,
  lipsyncLang: 'en',
};

export const DEFAULT_CHARACTER_MODEL_ID: CharacterModelId = 'brunette';

// Head, eyelid and bone adjustments are taken from the TalkingHead demo config (siteconfig.js).
export const CHARACTER_MODELS: Record<CharacterModelId, AvatarOptions> = {
  brunette: {
    url: '/avatars/brunette.glb',
    body: 'F',
  },
  avatarSdk: {
    url: '/avatars/avatarsdk.glb',
    body: 'M',
    retarget: {
      Neck: { z: -0.01, rx: -0.15 },
      Neck1: { z: -0.01, rx: -0.15 },
      Neck2: { z: -0.01, rx: -0.15 },
      LeftShoulder: { rz: -0.3 },
      RightShoulder: { rz: 0.3 },
      scaleToEyesLevel: 1.0,
      origin: { y: -0.1 },
    },
    baseline: { headRotateX: -0.04, eyeBlinkLeft: 0.05, eyeBlinkRight: 0.05 },
  },
  vroid: {
    url: '/avatars/vroid.glb',
    body: 'F',
    baseline: { headRotateX: -0.1, eyeBlinkLeft: 0.05, eyeBlinkRight: 0.05 },
  },
  mpfb: {
    url: '/avatars/mpfb.glb',
    body: 'F',
    baseline: { headRotateX: -0.01, eyeBlinkLeft: 0.05, eyeBlinkRight: 0.05 },
  },
};

export const INITIAL_LOAD_STATE: LoadState = {
  status: LoadStatus.Loading,
  progress: 0,
};

export const DEFAULT_CHARACTER_INFO: CharacterInfo = {
  name: 'Anna',
  profession: 'Писательница',
  city: 'Sydney',
  biography:
    'Анна пишет романы у океана и собирает истории случайных встреч. Переехала в Сидней за тишиной и длинными прогулками у воды.',
  habits: [
    'Утренний кофе до рассвета',
    'Заметки в бумажном блокноте',
    'Вечерняя прогулка по набережной',
  ],
  hobbies: ['Литература', 'Фотография', 'Плавание'],
  interests: ['Современная проза', 'Психология персонажей', 'Путешествия вдоль побережья'],
  emotions: DEFAULT_MOOD_OPTIONS,
  gestures: DEFAULT_GESTURE_OPTIONS,
};
