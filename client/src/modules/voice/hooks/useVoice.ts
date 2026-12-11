import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HEADTTS_MODULE_URL,
  HEADTTS_OPTIONS,
  INITIAL_VOICE_STATE,
  VOICE_SETUP,
} from '@/modules/voice/constants/voice';
import type { HeadTts, HeadTtsModule } from '@/modules/voice/types/headtts';
import type { VoiceCharacter } from '@/modules/voice/types/speaker';
import { VoiceStatus } from '@/modules/voice/types/voice';
import type { UseVoiceResult, VoiceState } from '@/modules/voice/types/voice';
import { getErrorMessage } from '@/modules/voice/utils/getErrorMessage';

async function connectVoice(
  audioCtx: AudioContext,
  onProgress: (progress: number) => void,
): Promise<HeadTts> {
  const { HeadTTS } = (await import(/* @vite-ignore */ HEADTTS_MODULE_URL)) as HeadTtsModule;
  const voice = new HeadTTS({ ...HEADTTS_OPTIONS, audioCtx });

  await voice.connect(null, (event) => {
    if (event.lengthComputable) {
      onProgress(Math.round((event.loaded / event.total) * 100));
    }
  });
  await voice.setup(VOICE_SETUP);

  return voice;
}

/**
 * Gives a character a voice: synthesizes English speech in the browser with HeadTTS
 * and plays it with lip-sync.
 *
 * The voice model is downloaded on the first `speak` call, not on mount,
 * because it weighs from tens to hundreds of megabytes.
 *
 * @param character - Loaded character with `audioCtx` and `speakAudio`, or `null` while loading.
 * @returns The current `voiceState` and the `speak` function.
 *
 * @example
 * const { voiceState, speak } = useVoice(character);
 * await speak('Hello there!');
 */
export function useVoice(character: VoiceCharacter | null): UseVoiceResult {
  const voiceRef = useRef<Promise<HeadTts> | null>(null);
  const [voiceState, setVoiceState] = useState<VoiceState>(INITIAL_VOICE_STATE);

  useEffect(() => {
    voiceRef.current = null;
    setVoiceState(INITIAL_VOICE_STATE);
  }, [character]);

  const speak = useCallback(
    async (text: string): Promise<void> => {
      if (!character) {
        return;
      }

      // Browsers only allow audio to start from a user gesture, so resume before any await.
      void character.audioCtx.resume();

      voiceRef.current ??= connectVoice(character.audioCtx, (progress) => {
        setVoiceState({ status: VoiceStatus.Loading, progress });
      });

      try {
        const voice = await voiceRef.current;

        setVoiceState({ status: VoiceStatus.Synthesizing });

        const messages = await voice.synthesize({ input: text }, (message) => {
          if (message.type === 'audio') {
            character.speakAudio(message.data);
          }
        });
        const errorMessage = messages.find((message) => message.type === 'error');

        if (errorMessage) {
          throw new Error(errorMessage.data.error);
        }

        setVoiceState({ status: VoiceStatus.Ready });
      } catch (error) {
        voiceRef.current = null;
        setVoiceState({ status: VoiceStatus.Error, message: getErrorMessage(error) });
      }
    },
    [character],
  );

  return { voiceState, speak };
}
