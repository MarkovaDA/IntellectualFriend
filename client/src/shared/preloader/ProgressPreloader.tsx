import type { ReactElement } from 'react';
import type { ProgressPreloaderProps } from '@/shared/preloader/types';
import '@/shared/preloader/preloader.css';

const RING_SIZE = 88;
const STROKE_WIDTH = 3;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Circular progress preloader for long-running loads with a known percentage.
 *
 * @param props.progress - Load progress from 0 to 100.
 * @param props.label - Optional status text under the ring.
 * @param props.className - Extra class names for the root element.
 * @returns Accessible progress indicator.
 *
 * @example
 * <ProgressPreloader progress={42} label="Загрузка модели…" />
 */
export function ProgressPreloader({
  progress,
  label,
  className,
}: ProgressPreloaderProps): ReactElement {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));
  const offset = CIRCUMFERENCE - (clamped / 100) * CIRCUMFERENCE;
  const rootClassName = ['preloader', 'preloader--progress', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={rootClassName}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label ?? 'Загрузка'}
    >
      <div className="preloader__progress-wrap" aria-hidden="true">
        <svg
          className="preloader__progress-svg"
          width={RING_SIZE}
          height={RING_SIZE}
          viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
        >
          <circle
            className="preloader__progress-track"
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE_WIDTH}
          />
          <circle
            className="preloader__progress-value"
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RADIUS}
            fill="none"
            strokeWidth={STROKE_WIDTH}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="preloader__progress-percent">{clamped}%</span>
      </div>
      {label ? <span className="preloader__label">{label}</span> : null}
    </div>
  );
}
