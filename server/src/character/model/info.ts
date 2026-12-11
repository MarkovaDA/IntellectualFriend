import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export type CharacterId = 'brunette' | 'avatarSdk' | 'vroid' | 'mpfb';

export type CharacterMood =
  | 'neutral'
  | 'happy'
  | 'angry'
  | 'sad'
  | 'fear'
  | 'disgust'
  | 'love'
  | 'sleep';

export type CharacterGestureId =
  | 'handup'
  | 'index'
  | 'ok'
  | 'thumbup'
  | 'thumbdown'
  | 'side'
  | 'shrug'
  | 'namaste';

export interface CharacterEmotion {
  id: CharacterMood;
  label: string;
}

export interface CharacterGesture {
  id: CharacterGestureId;
  label: string;
}

export interface CharacterInfo {
  id: CharacterId;
  name: string;
  profession: string;
  city: string;
  biography: string;
  /** Optional English intro for alternate TTS engines; Azure uses `biography`. */
  speechText: string;
  habits: string[];
  hobbies: string[];
  interests: string[];
  emotions: CharacterEmotion[];
  gestures: CharacterGesture[];
}

export const DEFAULT_CHARACTER_ID: CharacterId = 'brunette';

const charactersPath = join(
  dirname(fileURLToPath(import.meta.url)),
  '..',
  'data',
  'characters.json',
);

export const CHARACTER_INFO_BY_ID = JSON.parse(
  readFileSync(charactersPath, 'utf8'),
) as Record<CharacterId, CharacterInfo>;
