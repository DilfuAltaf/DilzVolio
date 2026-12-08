import { createContext } from 'react';

export type CursorType = 'default' | 'pointer' | 'project' | 'play' | 'inspect' | 'drag' | 'text';

export interface CursorContextType {
  cursorType: CursorType;
  cursorText: string;
  setCursorType: (type: CursorType, text?: string) => void;
  resetCursor: () => void;
}

export const CursorContext = createContext<CursorContextType>({
  cursorType: 'default',
  cursorText: '',
  setCursorType: () => {},
  resetCursor: () => {},
});
