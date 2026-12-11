import {
  CHARACTER_INFO_BY_ID,
  type CharacterId,
  type CharacterInfo,
} from '@/character/model/info.js';

export function getCharacterInfoById(id: string): CharacterInfo | undefined {
  if (!Object.hasOwn(CHARACTER_INFO_BY_ID, id)) {
    return undefined;
  }

  return CHARACTER_INFO_BY_ID[id as CharacterId];
}

