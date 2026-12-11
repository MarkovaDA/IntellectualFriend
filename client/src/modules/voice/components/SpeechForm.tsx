import { useEffect, useId, useState } from 'react';
import type { FormEvent, ReactElement } from 'react';
import { VoiceStatusMessage } from '@/modules/voice/components/VoiceStatusMessage';
import { DEFAULT_SPEECH_TEXT } from '@/modules/voice/constants/voice';
import { VoiceStatus } from '@/modules/voice/types/voice';
import type { SpeechFormProps } from '@/modules/voice/types/voice';
import '@/modules/voice/styles/voice.css';

/**
 * Form for making the character say a phrase out loud.
 * Uses `speak` / `voiceState` from `useVoice` (owned by `Character`).
 *
 * @param props.character - Loaded character, or `null` while it's loading.
 * The form is disabled until the character is ready.
 * @param props.speak - Speak function from `useVoice`.
 * @param props.voiceState - Current voice status from `useVoice`.
 * @param props.defaultText - Initial phrase (e.g. the character biography).
 * @returns A text field, the "Say" button and the voice status.
 *
 * @example
 * <SpeechForm
 *   character={character}
 *   speak={speak}
 *   voiceState={voiceState}
 *   defaultText={info.biography}
 * />
 */
export function SpeechForm({
  character,
  speak,
  voiceState,
  defaultText = DEFAULT_SPEECH_TEXT,
}: SpeechFormProps): ReactElement {
  const textId = useId();
  const [text, setText] = useState(defaultText);

  useEffect(() => {
    setText(defaultText);
  }, [defaultText]);

  const isBusy =
    voiceState.status === VoiceStatus.Loading || voiceState.status === VoiceStatus.Synthesizing;
  const isDisabled = character === null || isBusy || text.trim() === '';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void speak(text.trim());
  }

  return (
    <form className="speech-form" onSubmit={handleSubmit}>
      <label className="speech-form__title" htmlFor={textId}>
        Рассказывает о себе
      </label>

      <textarea
        id={textId}
        className="speech-form__input"
        lang="ru"
        rows={5}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button type="submit" className="speech-form__submit" disabled={isDisabled}>
        Рассказать
      </button>

      <VoiceStatusMessage voiceState={voiceState} />
    </form>
  );
}
