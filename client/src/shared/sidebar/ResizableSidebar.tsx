import { useEffect, useId, useRef } from 'react';
import type { ReactElement } from 'react';
import { SIDEBAR_DEFAULT_WIDTH } from '@/shared/sidebar/constants';
import type { ResizableSidebarProps } from '@/shared/sidebar/types';
import { useResizableSidebar } from '@/shared/sidebar/useResizableSidebar';
import '@/shared/sidebar/sidebar.css';

/**
 * Right-side panel with a drag handle to resize or collapse it.
 *
 * @param props.children - Content rendered inside the scrollable panel.
 * @param props.className - Extra class names for the outer shell.
 * @param props.panelClassName - Extra class names for the panel element.
 * @param props.handleLabel - Accessible label for the resize handle.
 * @param props.onStateChange - Notified when width, open or drag state changes.
 * @returns Shell with handle and resizable aside.
 *
 * @example
 * <ResizableSidebar>
 *   <h1>Title</h1>
 * </ResizableSidebar>
 */
export function ResizableSidebar({
  children,
  className,
  panelClassName,
  defaultWidth,
  minWidth,
  maxWidth,
  collapseWidth,
  handleLabel = 'Перетащите, чтобы изменить ширину панели',
  onStateChange,
}: ResizableSidebarProps): ReactElement {
  const sidebarId = useId();
  const onStateChangeRef = useRef(onStateChange);
  const { width, isDragging, isOpen, onHandlePointerDown } = useResizableSidebar({
    defaultWidth,
    minWidth,
    maxWidth,
    collapseWidth,
  });
  const contentWidth = Math.max(width, defaultWidth ?? SIDEBAR_DEFAULT_WIDTH);

  useEffect(() => {
    onStateChangeRef.current = onStateChange;
  }, [onStateChange]);

  useEffect(() => {
    onStateChangeRef.current?.({ width, isDragging, isOpen });
  }, [width, isDragging, isOpen]);

  const shellClassName = [
    'sidebar',
    isOpen ? 'sidebar--open' : '',
    isDragging ? 'sidebar--dragging' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const asideClassName = ['sidebar__panel', panelClassName].filter(Boolean).join(' ');

  return (
    <div className={shellClassName}>
      <button
        type="button"
        className="sidebar__toggle"
        aria-controls={sidebarId}
        aria-expanded={isOpen}
        aria-label={handleLabel}
        onPointerDown={onHandlePointerDown}
      >
        <span className="sidebar__arrow" aria-hidden="true">
          {isOpen ? '→' : '←'}
        </span>
      </button>

      <aside
        className={asideClassName}
        id={sidebarId}
        aria-hidden={!isOpen}
        style={{ width: `${width}px` }}
      >
        <div className="sidebar__inner" style={{ width: `${contentWidth}px` }}>
          {children}
        </div>
      </aside>
    </div>
  );
}
