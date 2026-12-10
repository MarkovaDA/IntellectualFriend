declare module '@met4citizen/talkinghead' {
  export type CameraView = 'full' | 'mid' | 'upper' | 'head';

  export type Mood =
    | 'neutral'
    | 'happy'
    | 'angry'
    | 'sad'
    | 'fear'
    | 'disgust'
    | 'love'
    | 'sleep';

  export type Gesture =
    | 'handup'
    | 'index'
    | 'ok'
    | 'thumbup'
    | 'thumbdown'
    | 'side'
    | 'shrug'
    | 'namaste';

  export interface TalkingHeadOptions {
    ttsEndpoint?: string | null;
    ttsApikey?: string | null;
    lipsyncModules?: string[];
    lipsyncLang?: string;
    cameraView?: CameraView;
    cameraDistance?: number;
    cameraX?: number;
    cameraY?: number;
    cameraRotateEnable?: boolean;
    cameraPanEnable?: boolean;
    cameraZoomEnable?: boolean;
    avatarMood?: Mood;
    modelFPS?: number;
    modelPixelRatio?: number;
  }

  export interface AvatarOptions {
    url: string;
    body?: 'M' | 'F';
    avatarMood?: Mood;
    lipsyncLang?: string;
    ttsLang?: string;
    ttsVoice?: string;
    baseline?: Record<string, number>;
    retarget?: Record<string, unknown>;
  }

  export interface SpeakAudioData {
    audio: AudioBuffer;
    words: string[];
    wtimes: number[];
    wdurations: number[];
    visemes?: string[];
    vtimes?: number[];
    vdurations?: number[];
  }

  export class TalkingHead {
    readonly audioCtx: AudioContext;
    constructor(node: HTMLElement, options?: TalkingHeadOptions);
    showAvatar(
      avatar: AvatarOptions,
      onprogress?: ((event: ProgressEvent) => void) | null,
    ): Promise<void>;
    setMood(mood: Mood): void;
    setView(view: CameraView, options?: Partial<TalkingHeadOptions> | null): void;
    playGesture(name: Gesture, dur?: number, mirror?: boolean, ms?: number): void;
    speakText(text: string, options?: Record<string, unknown> | null): void;
    speakAudio(
      audio: SpeakAudioData,
      options?: Record<string, unknown> | null,
      onsubtitles?: ((word: string) => void) | null,
    ): void;
    stopSpeaking(): void;
    start(): void;
    stop(): void;
    dispose(): void;
  }
}
