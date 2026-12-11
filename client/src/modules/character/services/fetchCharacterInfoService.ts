import type { Gesture, Mood } from '@/modules/character/lib/talkingCharacter';
import type {
  CharacterEmotion,
  CharacterGesture,
  CharacterInfo,
  CharacterModelId,
} from '@/modules/character/types/character';

const API_PATH = '/api/character';

const MOOD_IDS = new Set<Mood>([
  'neutral',
  'happy',
  'angry',
  'sad',
  'fear',
  'disgust',
  'love',
  'sleep',
]);

const GESTURE_IDS = new Set<Gesture>([
  'handup',
  'index',
  'ok',
  'thumbup',
  'thumbdown',
  'side',
  'shrug',
  'namaste',
]);

/**
 * Loads character profile data from the API.
 *
 * Instantiated once via {@link FetchCharacterInfoService.getInstance}.
 */
export class FetchCharacterInfoService {
  private static instance: FetchCharacterInfoService | undefined;

  private constructor() {}

  /** Returns the shared service instance. */
  static getInstance(): FetchCharacterInfoService {
    if (!FetchCharacterInfoService.instance) {
      FetchCharacterInfoService.instance = new FetchCharacterInfoService();
    }

    return FetchCharacterInfoService.instance;
  }

  /**
   * Loads character details for the given model id.
   *
   * @param id - Character model id, for example `brunette` or `vroid`.
   * @param signal - Optional abort signal for in-flight request cancellation.
   * @returns Full character profile, including emotions and gestures.
   * @throws When the response is not ok or the payload is invalid.
   *
   * @example
   * const info = await FetchCharacterInfoService.getInstance().getById('brunette');
   */
  async getById(id: CharacterModelId, signal?: AbortSignal): Promise<CharacterInfo> {
    const response = await fetch(`${API_PATH}/${id}`, { signal });

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? `Персонаж «${id}» не найден`
          : `Не удалось загрузить данные персонажа (${response.status})`,
      );
    }

    const data: unknown = await response.json();

    if (!isCharacterInfo(data)) {
      throw new Error('Сервер вернул некорректные данные персонажа');
    }

    return {
      name: data.name,
      profession: data.profession,
      city: data.city,
      biography: data.biography,
      speechText: data.speechText,
      habits: data.habits,
      hobbies: data.hobbies,
      interests: data.interests,
      emotions: data.emotions,
      gestures: data.gestures,
    };
  }
}

/** Shared singleton instance of {@link FetchCharacterInfoService}. */
export const fetchCharacterInfoService = FetchCharacterInfoService.getInstance();

function isCharacterInfo(value: unknown): value is CharacterInfo {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    typeof candidate.profession === 'string' &&
    typeof candidate.city === 'string' &&
    typeof candidate.biography === 'string' &&
    typeof candidate.speechText === 'string' &&
    isStringArray(candidate.habits) &&
    isStringArray(candidate.hobbies) &&
    isStringArray(candidate.interests) &&
    isEmotionArray(candidate.emotions) &&
    isGestureArray(candidate.gestures)
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isEmotionArray(value: unknown): value is CharacterEmotion[] {
  return Array.isArray(value) && value.length > 0 && value.every(isCharacterEmotion);
}

function isGestureArray(value: unknown): value is CharacterGesture[] {
  return Array.isArray(value) && value.length > 0 && value.every(isCharacterGesture);
}

function isCharacterEmotion(value: unknown): value is CharacterEmotion {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return isMood(candidate.id) && typeof candidate.label === 'string';
}

function isCharacterGesture(value: unknown): value is CharacterGesture {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return isGesture(candidate.id) && typeof candidate.label === 'string';
}

function isMood(value: unknown): value is Mood {
  return typeof value === 'string' && MOOD_IDS.has(value as Mood);
}

function isGesture(value: unknown): value is Gesture {
  return typeof value === 'string' && GESTURE_IDS.has(value as Gesture);
}
