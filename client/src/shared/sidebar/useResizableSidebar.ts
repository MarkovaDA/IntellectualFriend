import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  SIDEBAR_COLLAPSE_WIDTH,
  SIDEBAR_DEFAULT_WIDTH,
  SIDEBAR_MAX_WIDTH,
  SIDEBAR_MIN_WIDTH,
} from '@/shared/sidebar/constants';
import type {
  UseResizableSidebarOptions,
  UseResizableSidebarResult,
} from '@/shared/sidebar/types';

/**
 * Lets the user drag a sidebar handle left/right to resize the panel width.
 *
 * Dragging left expands a right-side sidebar; dragging right collapses it.
 * On release, widths below the collapse threshold snap shut.
 *
 * Listeners are attached to `window` immediately on pointer down so dragging
 * keeps working even when the cursor leaves the handle.
 *
 * @param options.defaultWidth - Initial panel width in pixels.
 * @param options.minWidth - Smallest allowed width while dragging.
 * @param options.maxWidth - Largest allowed width while dragging.
 * @param options.collapseWidth - Release below this snaps the panel shut.
 * @returns Current width, drag state and a pointer-down handler for the handle.
 *
 * @example
 * const { width, onHandlePointerDown } = useResizableSidebar();
 */
export function useResizableSidebar({
  defaultWidth = SIDEBAR_DEFAULT_WIDTH,
  minWidth = SIDEBAR_MIN_WIDTH,
  maxWidth = SIDEBAR_MAX_WIDTH,
  collapseWidth = SIDEBAR_COLLAPSE_WIDTH,
}: UseResizableSidebarOptions = {}): UseResizableSidebarResult {
  const [width, setWidth] = useState(defaultWidth);
  const [isDragging, setIsDragging] = useState(false);
  const widthRef = useRef(width);
  const limitsRef = useRef({ minWidth, maxWidth, collapseWidth });

  useEffect(() => {
    widthRef.current = width;
  }, [width]);

  useEffect(() => {
    limitsRef.current = { minWidth, maxWidth, collapseWidth };
  }, [minWidth, maxWidth, collapseWidth]);

  const onHandlePointerDown = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const pointerId = event.pointerId;
    const startX = event.clientX;
    const startWidth = widthRef.current;

    setIsDragging(true);
    document.body.style.cursor = 'ew-resize';
    document.body.style.userSelect = 'none';

    const clampWidth = (value: number) => {
      const { minWidth: min, maxWidth: max } = limitsRef.current;

      return Math.min(max, Math.max(min, value));
    };

    const onPointerMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) {
        return;
      }

      moveEvent.preventDefault();
      const nextWidth = clampWidth(startWidth + (startX - moveEvent.clientX));
      widthRef.current = nextWidth;
      setWidth(nextWidth);
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) {
        return;
      }

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      setIsDragging(false);

      const { collapseWidth: collapse, minWidth: min } = limitsRef.current;
      const snappedWidth = widthRef.current < collapse ? min : widthRef.current;
      widthRef.current = snappedWidth;
      setWidth(snappedWidth);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }, []);

  return {
    width,
    isDragging,
    isOpen: width > 0,
    onHandlePointerDown,
  };
}
