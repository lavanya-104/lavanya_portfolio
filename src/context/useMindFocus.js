import { createContext, useContext } from 'react';

export const MindFocusContext = createContext(null);

export const useMindFocus = () => {
  const ctx = useContext(MindFocusContext);
  if (!ctx) {
    throw new Error('useMindFocus must be used within MindFocusProvider');
  }
  return ctx;
};
