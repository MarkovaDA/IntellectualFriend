import type { ReactElement } from 'react';
import { LoadStatus } from '@/modules/character/types/character';
import type { CharacterLoadMessageProps } from '@/modules/character/types/character';

/**
 * Shows the model loading progress or the loading error.
 *
 * @param props.loadState - Current model load state.
 * @returns A status message while loading, an alert on error, and nothing once ready.
 *
 * @example
 * <CharacterLoadMessage loadState={loadState} />
 */
export function CharacterLoadMessage({
  loadState,
}: CharacterLoadMessageProps): ReactElement | null {
  switch (loadState.status) {
    case LoadStatus.Loading:
      return (
        <p className="character__message" role="status">
          Загрузка модели… {loadState.progress}%
        </p>
      );

    case LoadStatus.Error:
      return (
        <p className="character__message character__message--error" role="alert">
          Не удалось загрузить модель: {loadState.message}
        </p>
      );

    case LoadStatus.Ready:
      return null;
  }
}
