import type { ReactElement } from 'react';
import type { PreloaderProps } from '@/shared/preloader/types';
import '@/shared/preloader/preloader.css';

/**
 * Compact animated spinner for inline and overlay loading states.
 *
 * @param props.label - Optional status text under the spinner.
 * @param props.size - Visual size: `sm`, `md` or `lg`.
 * @param props.className - Extra class names for the root element.
 * @returns Accessible loading indicator.
 *
 * @example
 * <Preloader label="Загрузка данных…" size="sm" />
 */
export function Preloader({
  label,
  size = 'md',
  className,
}: PreloaderProps): ReactElement {
  const rootClassName = ['preloader', `preloader--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClassName} role="status" aria-live="polite">
      <span className="preloader__orbit" aria-hidden="true">
        <span className="preloader__ring preloader__ring--outer" />
        <span className="preloader__ring preloader__ring--inner" />
        <span className="preloader__core" />
      </span>
      {label ? <span className="preloader__label">{label}</span> : null}
      <span className="preloader__sr-only">{label ?? 'Загрузка…'}</span>
    </div>
  );
}
