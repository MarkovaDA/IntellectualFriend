import type { HeadTtsOptions, HeadTtsSetup } from '@/modules/character/types/headtts';
import { VoiceStatus } from '@/modules/character/types/voice';
import type { VoiceState } from '@/modules/character/types/voice';

// The npm package can't be installed on Windows (its postinstall script is Unix-only),
// so HeadTTS is loaded from the CDN at runtime.
const HEADTTS_CDN_URL = 'https://cdn.jsdelivr.net/npm/@met4citizen/headtts@1.4.0';

export const HEADTTS_MODULE_URL = `${HEADTTS_CDN_URL}/modules/headtts.mjs`;

export const VOICE_SETUP: HeadTtsSetup = {
  voice: 'af_bella',
  language: 'en-us',
  speed: 1,
  audioEncoding: 'wav',
};

export const HEADTTS_OPTIONS: HeadTtsOptions = {
  endpoints: ['webgpu', 'wasm'],
  workerModule: `${HEADTTS_CDN_URL}/modules/worker-tts.mjs`,
  dictionaryURL: `${HEADTTS_CDN_URL}/dictionaries/`,
  languages: [VOICE_SETUP.language],
  voices: [VOICE_SETUP.voice],
};

export const INITIAL_VOICE_STATE: VoiceState = { status: VoiceStatus.Idle };
