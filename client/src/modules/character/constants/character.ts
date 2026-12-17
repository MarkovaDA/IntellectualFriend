import { getCharacterInfoById } from '@/modules/character/constants/characterInfo';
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
const avatarUrl = (fileName: string): string =>
  `${import.meta.env.BASE_URL}avatars/${fileName}`;

export const CHARACTER_MODELS: Record<CharacterModelId, AvatarOptions> = {
  brunette: {
    url: avatarUrl('brunette.glb'),
    body: 'F',
  },
  avatarSdk: {
    url: avatarUrl('avatarsdk.glb'),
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
    url: avatarUrl('vroid.glb'),
    body: 'F',
    baseline: { headRotateX: -0.1, eyeBlinkLeft: 0.05, eyeBlinkRight: 0.05 },
  },
  mpfb: {
    url: avatarUrl('mpfb.glb'),
    body: 'F',
    baseline: { headRotateX: -0.01, eyeBlinkLeft: 0.05, eyeBlinkRight: 0.05 },
  },
};

export const INITIAL_LOAD_STATE: LoadState = {
  status: LoadStatus.Loading,
  progress: 0,
};

export const DEFAULT_CHARACTER_INFO: CharacterInfo = getCharacterInfoById(
  DEFAULT_CHARACTER_MODEL_ID,
);
