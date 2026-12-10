import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext(null);

export const useSmoothScroll = () => {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
};
