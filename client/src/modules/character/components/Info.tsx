import { useId, useState } from 'react';
import type { ReactElement } from 'react';
import { DEFAULT_CHARACTER_INFO } from '@/modules/character/constants/character';
import type { CharacterInfoProps } from '@/modules/character/types/character';
import { LoadStatus } from '@/modules/character/types/loadStatus';
import { Preloader } from '@/shared';

/**
 * Shows the character's profile: basics always visible, extra details in a pull-down drawer.
 *
 * @param props.info - Hero details. Falls back to `DEFAULT_CHARACTER_INFO` when omitted.
 * @param props.status - Optional request status while info is loaded from the server.
 * @param props.errorMessage - Shown when `status` is `error`.
 * @returns An info card about the character.
 *
 * @example
 * <CharacterInfo />
 * <CharacterInfo info={characterInfo} />
 */
export function CharacterInfo({
  info = DEFAULT_CHARACTER_INFO,
  status,
  errorMessage,
}: CharacterInfoProps): ReactElement {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const drawerId = useId();

  return (
    <section
      className="character-info"
      aria-label="О персонаже"
      aria-busy={status === LoadStatus.Loading}
    >
      <h2 className="character-info__name">{info.name}</h2>

      <dl className="character-info__details">
        <div className="character-info__row">
          <dt className="character-info__label">Профессия</dt>
          <dd className="character-info__value">{info.profession}</dd>
        </div>

        <div className="character-info__row">
          <dt className="character-info__label">Город</dt>
          <dd className="character-info__value">{info.city}</dd>
        </div>
      </dl>

      <div className={`character-info__drawer${isDrawerOpen ? ' character-info__drawer--open' : ''}`}>
        <button
          type="button"
          className="character-info__drawer-toggle"
          aria-expanded={isDrawerOpen}
          aria-controls={drawerId}
          onClick={() => setIsDrawerOpen((open) => !open)}
        >
          <span className="character-info__drawer-handle" aria-hidden="true" />
          <span className="character-info__drawer-toggle-label">
            {isDrawerOpen ? 'Свернуть' : 'Дополнительная информация'}
          </span>
        </button>

        <div className="character-info__drawer-panel" id={drawerId}>
          <div className="character-info__drawer-panel-inner">
            <dl className="character-info__details character-info__details--extra">
              <div className="character-info__row">
                <dt className="character-info__label">Биография</dt>
                <dd className="character-info__value character-info__value--text">{info.biography}</dd>
              </div>

              <div className="character-info__row">
                <dt className="character-info__label">Привычки</dt>
                <dd className="character-info__value">
                  <ul className="character-info__list">
                    {info.habits.map((habit) => (
                      <li key={habit}>{habit}</li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="character-info__row">
                <dt className="character-info__label">Хобби</dt>
                <dd className="character-info__value">
                  <ul className="character-info__chips">
                    {info.hobbies.map((hobby) => (
                      <li key={hobby} className="character-info__chip">
                        {hobby}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="character-info__row">
                <dt className="character-info__label">Интересы</dt>
                <dd className="character-info__value">
                  <ul className="character-info__chips">
                    {info.interests.map((interest) => (
                      <li key={interest} className="character-info__chip">
                        {interest}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {status === LoadStatus.Loading ? (
        <Preloader label="Загрузка данных…" size="sm" className="character-info__preloader" />
      ) : null}

      {status === LoadStatus.Error ? (
        <p className="character-info__status character-info__status--error" role="alert">
          {errorMessage ?? 'Не удалось загрузить данные персонажа'}
        </p>
      ) : null}
    </section>
  );
}
