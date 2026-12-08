import { useContext } from 'react';
import { CursorContext } from '../context/cursorContextDef';
import type { CursorContextType } from '../context/cursorContextDef';

export function useCursor(): CursorContextType {
  return useContext(CursorContext);
}
