import type { ReactElement } from 'react';
import { VoiceStatus } from '@/modules/voice/types/voice';
import type { VoiceStatusMessageProps } from '@/modules/voice/types/voice';

/**
 * Shows what the voice is doing: waiting, synthesizing or failing.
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
          Озвучка через системный голос Windows (Web Speech API), без сервера.
        </p>
      );

    case VoiceStatus.Loading:
      return (
        <p className="speech-form__message" role="status">
          Подготовка голоса… {voiceState.progress}%
        </p>
      );

    case VoiceStatus.Synthesizing:
      return (
        <p className="speech-form__message" role="status">
          Говорит…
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
