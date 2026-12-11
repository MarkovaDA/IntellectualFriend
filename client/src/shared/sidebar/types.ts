import type { ReactNode } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

/** Options for `useResizableSidebar`. */
export interface UseResizableSidebarOptions {
  defaultWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  collapseWidth?: number;
}

/** Current size and drag state of a resizable sidebar. */
export interface ResizableSidebarState {
  width: number;
  isDragging: boolean;
  isOpen: boolean;
}

/** Values returned by `useResizableSidebar`. */
export interface UseResizableSidebarResult extends ResizableSidebarState {
  onHandlePointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
}

/** Props for the shared resizable sidebar panel. */
export interface ResizableSidebarProps {
  children: ReactNode;
  className?: string;
  panelClassName?: string;
  defaultWidth?: number;
  minWidth?: number;
  maxWidth?: number;
  collapseWidth?: number;
  handleLabel?: string;
  onStateChange?: (state: ResizableSidebarState) => void;
}
