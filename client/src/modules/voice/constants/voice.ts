import { VoiceStatus } from '@/modules/voice/types/voice';
import type { VoiceState } from '@/modules/voice/types/voice';

export const DEFAULT_SPEECH_TEXT =
  'Привет! Меня зовут Анна. Я писательница и живу в Сиднее.';

export const INITIAL_VOICE_STATE: VoiceState = { status: VoiceStatus.Idle };
