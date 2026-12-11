import { useEffect, useState } from 'react';
import { DEFAULT_CHARACTER_INFO } from '@/modules/character/constants/character';
import { fetchCharacterInfoService } from '@/modules/character/services/fetchCharacterInfoService';
import type {
  CharacterInfo,
  CharacterModelId,
  UseCharacterInfoResult,
} from '@/modules/character/types/character';
import { LoadStatus } from '@/modules/character/types/loadStatus';
import { getErrorMessage } from '@/modules/character/utils/getErrorMessage';

/**
 * Loads sidebar character details from the server for the selected model.
 *
 * Keeps the last successful `info` while a new request is in flight, so the
 * sidebar does not flash empty on model switch.
 *
 * @param modelId - Selected character model id.
 * @returns Current `info` and request `status` / error `message`.
 *
 * @example
 * const { info, status } = useCharacterInfo(modelId);
 */
export function useCharacterInfo(modelId: CharacterModelId): UseCharacterInfoResult {
  const [info, setInfo] = useState<CharacterInfo>(DEFAULT_CHARACTER_INFO);
  const [status, setStatus] = useState<LoadStatus>(LoadStatus.Loading);
  const [message, setMessage] = useState<string | undefined>();

  useEffect(() => {
    const controller = new AbortController();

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

        setStatus(LoadStatus.Error);
        setMessage(getErrorMessage(error));
      },

    );

    return () => {
      controller.abort();
    };
  }, [modelId]);

  return { info, status, message };
}
