import { useCallback, useEffect, useState } from 'react';
import { INITIAL_VOICE_STATE } from '@/modules/voice/constants/voice';
import type { VoiceCharacter } from '@/modules/voice/types/speaker';
import { VoiceStatus } from '@/modules/voice/types/voice';
import type { UseVoiceResult, VoiceState } from '@/modules/voice/types/voice';
import { getErrorMessage } from '@/modules/voice/utils/getErrorMessage';
import { pickRussianVoice } from '@/modules/voice/utils/pickRussianVoice';

/**
 * Speaks text with the browser Web Speech API (Russian system voice).
 * Audio only — call `speak` from a user gesture (e.g. the "Рассказать" button).
 *
 * @param character - Loaded character, or `null` while loading.
 * @returns The current `voiceState` and the `speak` function.
 *
 * @example
 * const { voiceState, speak } = useVoice(character);
 * await speak('Привет! Меня зовут Анна.');
 */
export function useVoice(character: VoiceCharacter | null): UseVoiceResult {
  const [voiceState, setVoiceState] = useState<VoiceState>(INITIAL_VOICE_STATE);

  useEffect(() => {
    window.speechSynthesis?.cancel();
    setVoiceState(INITIAL_VOICE_STATE);
  }, [character]);

  const speak = useCallback(
    async (text: string): Promise<void> => {
      if (!character) {
        return;
      }

      const trimmed = text.trim();
      if (trimmed === '') {
        return;
      }

      if (!('speechSynthesis' in window)) {
        setVoiceState({
          status: VoiceStatus.Error,
          message: 'Браузер не поддерживает Web Speech API',
        });
        return;
      }

      window.speechSynthesis.cancel();

      try {
        setVoiceState({ status: VoiceStatus.Synthesizing });
        await ensureVoicesLoaded();

        await speakWithUtterance(trimmed);

        setVoiceState({ status: VoiceStatus.Ready });
      } catch (error) {
        const message = getErrorMessage(error);
        // Chrome fires these when speech is cancelled or superseded — not real failures.
        if (message === 'interrupted' || message === 'canceled' || message === 'cancelled') {
          setVoiceState(INITIAL_VOICE_STATE);
          return;
        }

        setVoiceState({ status: VoiceStatus.Error, message });
      }
    },
    [character],
  );

  return { voiceState, speak };
}

function speakWithUtterance(text: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ru-RU';
    utterance.rate = 1;
    utterance.pitch = 1;

    const voice = pickRussianVoice(window.speechSynthesis.getVoices());
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      reject(new Error(event.error || 'Ошибка синтеза речи'));
    };

    window.speechSynthesis.speak(utterance);

    // Chrome sometimes pauses the queue after cancel(); nudge it.
    window.setTimeout(() => {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 50);
  });
}

function ensureVoicesLoaded(): Promise<void> {
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const onVoicesChanged = () => {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
      resolve();
    };

    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);
    window.setTimeout(() => {
      window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
      resolve();
    }, 700);
  });
}
