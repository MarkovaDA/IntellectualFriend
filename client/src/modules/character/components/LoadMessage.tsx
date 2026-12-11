import type { ReactElement } from 'react';
import { ProgressPreloader } from '@/shared';
import { LoadStatus } from '@/modules/character/types/loadStatus';
import type { CharacterLoadMessageProps } from '@/modules/character/types/loadStatus';

/**
 * Shows the model loading progress or the loading error.
 *
 * @param props.loadState - Current model load state.
 * @returns A status overlay while loading, an alert on error, and nothing once ready.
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
        <div className="preloader-overlay">
          <ProgressPreloader progress={loadState.progress} label="Загрузка модели…" />
        </div>
      );

    case LoadStatus.Error:
      return (
        <div className="preloader-overlay preloader-overlay--error" role="alert">
          <p className="preloader-overlay__error">
            Не удалось загрузить модель: {loadState.message}
          </p>
        </div>
      );

    case LoadStatus.Ready:
      return null;
  }
}
