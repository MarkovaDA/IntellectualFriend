import type { SpeakAudioData } from '@/modules/character/lib/talkingCharacter';

export interface HeadTtsOptions {
  endpoints?: string[];
  audioCtx?: AudioContext | null;
  workerModule?: string;
  dictionaryURL?: string;
  languages?: string[];
  voices?: string[];
}

export interface HeadTtsSetup {
  voice: string;
  language: string;
  speed: number;
  audioEncoding: 'wav' | 'pcm';
}

export interface HeadTtsAudioMessage {
  type: 'audio';
  data: SpeakAudioData;
}

export interface HeadTtsErrorMessage {
  type: 'error';
  data: { error: string };
}

export type HeadTtsMessage = HeadTtsAudioMessage | HeadTtsErrorMessage;

export interface HeadTts {
  connect(
    settings?: HeadTtsOptions | null,
    onprogress?: ((event: ProgressEvent) => void) | null,
  ): Promise<void>;
  setup(data: HeadTtsSetup): Promise<void>;
  synthesize(
    data: { input: string },
    onmessage?: (message: HeadTtsMessage) => void,
  ): Promise<HeadTtsMessage[]>;
}

export interface HeadTtsModule {
  HeadTTS: new (options?: HeadTtsOptions) => HeadTts;
}
