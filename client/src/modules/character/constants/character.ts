import type {
  AvatarOptions,
  CameraView,
  Mood,
  TalkingCharacterOptions,
} from '@/modules/character/lib/talkingCharacter';
import { LoadStatus } from '@/modules/character/types/character';
import type { CharacterModelId, LoadState } from '@/modules/character/types/character';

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
  avaturn: {
    url: '/avatars/avaturn.glb',
    body: 'F',
    retarget: {
      Hips: { y: 0.03 },
      Spine: { y: 0.02 },
      Spine1: { y: 0.02, z: 0.01 },
      LeftShoulder: { rx: -0.5 },
      RightShoulder: { rx: -0.5 },
      scaleToHipsLevel: 1.0,
    },
    baseline: { headRotateX: -0.05, eyeBlinkLeft: 0.15, eyeBlinkRight: 0.15 },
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
