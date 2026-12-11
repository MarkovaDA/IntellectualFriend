import type { CharacterController } from '@/character/model/character.js';
import { getCharacterInfoById } from '@/character/utils/getCharacterInfoById.js';

/**
 * HTTP handlers for character profile endpoints.
 *
 * Looks up a character by route id and returns the full profile payload,
 * including emotions and gestures used by the client controls.
 */
export const characterController: CharacterController = {
  /**
   * `GET /api/character/:id`
   *
   * Responds with `400` when `id` is missing, `404` when no character matches,
   * otherwise `200` with `CharacterInfo`.
   */
  getById(req, res) {
    const { id } = req.params;

    if (!id) {
      res.status(400).json({ error: 'Character id is required' });
      return;
    }

    const character = getCharacterInfoById(id);

    if (!character) {
      res.status(404).json({ error: 'Character not found' });
      return;
    }

    res.json(character);
  },
};
