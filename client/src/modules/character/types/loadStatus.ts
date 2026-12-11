/** Shared load lifecycle for avatar and profile requests. */
export enum LoadStatus {
  Loading = 'loading',
  Ready = 'ready',
  Error = 'error',
}

/** Load state while a resource is downloading. */
export interface LoadingState {
  status: LoadStatus.Loading;
  progress: number;
}

/** Load state after a resource is ready. */
export interface ReadyState {
  status: LoadStatus.Ready;
}

/** Load state when loading failed. */
export interface ErrorState {
  status: LoadStatus.Error;
  message: string;
}

export type LoadState = LoadingState | ReadyState | ErrorState;

/** Props for the overlay that shows avatar load progress or errors. */
export interface CharacterLoadMessageProps {
  loadState: LoadState;
}
