import type { ReactElement } from 'react';
import { VoiceStatus } from '@/modules/voice/types/voice';
import type { VoiceStatusMessageProps } from '@/modules/voice/types/voice';

/**
 * Shows what the voice is doing: waiting, downloading the model, synthesizing or failing.
 *
 * @param props.voiceState - Current voice state.
 * @returns A hint, a status message, an alert, or nothing once the voice is ready.
 *
 * @example
 * <VoiceStatusMessage voiceState={voiceState} />
 */
export function VoiceStatusMessage({ voiceState }: VoiceStatusMessageProps): ReactElement | null {
  switch (voiceState.status) {
    case VoiceStatus.Idle:
      return (
        <p className="speech-form__message">
          При первом запуске скачается голосовая модель, это может занять пару минут.
        </p>
      );

    case VoiceStatus.Loading:
      return (
        <p className="speech-form__message" role="status">
          Загрузка голоса… {voiceState.progress}%
        </p>
      );

    case VoiceStatus.Synthesizing:
      return (
        <p className="speech-form__message" role="status">
          Синтез речи…
        </p>
      );

    case VoiceStatus.Error:
      return (
        <p className="speech-form__message speech-form__message--error" role="alert">
          Не удалось синтезировать речь: {voiceState.message}
        </p>
      );

    case VoiceStatus.Ready:
      return null;
  }
}
