import { useContext } from 'react';
import { LanguageContext } from '../context/languageContextDef';
import type { LanguageContextType } from '../context/languageContextDef';

export function useLanguage(): LanguageContextType {
  return useContext(LanguageContext);
}
