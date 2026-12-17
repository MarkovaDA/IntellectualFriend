import { useEffect, useState } from 'react';
import { getCharacterInfoById } from '@/modules/character/constants/characterInfo';
import { fetchCharacterInfoService } from '@/modules/character/services/fetchCharacterInfoService';
import type {
  CharacterInfo,
  CharacterModelId,
  UseCharacterInfoResult,
} from '@/modules/character/types/character';
import { LoadStatus } from '@/modules/character/types/loadStatus';

/**
 * Loads sidebar character details for the selected model.
 *
 * Switches the local profile immediately on model change, then tries to refresh from the API.
 * If the server is unavailable, the local profile for that model stays on screen.
 *
 * @param modelId - Selected character model id.
 * @returns Current `info` and request `status` / error `message`.
 *
 * @example
 * const { info, status } = useCharacterInfo(modelId);
 */
export function useCharacterInfo(modelId: CharacterModelId): UseCharacterInfoResult {
  const [info, setInfo] = useState<CharacterInfo>(() => getCharacterInfoById(modelId));
  const [status, setStatus] = useState<LoadStatus>(LoadStatus.Loading);
  const [message, setMessage] = useState<string | undefined>();

  useEffect(() => {
    const controller = new AbortController();
    const localInfo = getCharacterInfoById(modelId);

    setInfo(localInfo);
    setStatus(LoadStatus.Loading);
    setMessage(undefined);

    fetchCharacterInfoService.getById(modelId, controller.signal).then(
      (nextInfo) => {
        setInfo(nextInfo);
        setStatus(LoadStatus.Ready);
      },
      (error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        // Keep the local profile when the API is unavailable (e.g. GitHub Pages).
        setInfo(localInfo);
        setStatus(LoadStatus.Ready);
        setMessage(undefined);
      },
    );

    return () => {
      controller.abort();
    };
  }, [modelId]);

  return { info, status, message };
}
