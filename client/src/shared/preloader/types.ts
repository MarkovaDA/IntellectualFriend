export type PreloaderSize = 'sm' | 'md' | 'lg';

export interface PreloaderProps {
  label?: string;
  size?: PreloaderSize;
  className?: string;
}

export interface ProgressPreloaderProps {
  progress: number;
  label?: string;
  className?: string;
}
