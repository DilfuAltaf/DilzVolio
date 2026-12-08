import React, { useState } from 'react';
import { CursorContext } from './cursorContextDef';
import type { CursorType } from './cursorContextDef';

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorType, setCursorTypeState] = useState<CursorType>('default');
  const [cursorText, setCursorText] = useState<string>('');

  const setCursorType = (type: CursorType, text = '') => {
    setCursorTypeState(type);
    setCursorText(text);
  };

  const resetCursor = () => {
    setCursorTypeState('default');
    setCursorText('');
  };

  return (
    <CursorContext.Provider value={{ cursorType, cursorText, setCursorType, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
};
