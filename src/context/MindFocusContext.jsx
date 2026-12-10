import { useState, useCallback, useMemo } from 'react';
import { MindFocusContext } from './useMindFocus';
import { useSmoothScroll } from './useSmoothScroll';

export const MindFocusProvider = ({ children }) => {
  const [focusedSkillId, setFocusedSkillId] = useState(null);
  const [focusedSkillName, setFocusedSkillName] = useState(null);

  const { scrollTo } = useSmoothScroll();

  const jumpToSkillInUniverse = useCallback(
    (skillId, skillName = null) => {
      setFocusedSkillId(skillId);
      setFocusedSkillName(skillName);
      scrollTo('skills', { offset: -72, duration: 0.9 });
    },
    [scrollTo]
  );

  const clearMindFocus = useCallback(() => {
    setFocusedSkillId(null);
    setFocusedSkillName(null);
  }, []);

  const value = useMemo(
    () => ({
      focusedSkillId,
      focusedSkillName,
      jumpToSkillInUniverse,
      clearMindFocus,
    }),
    [focusedSkillId, focusedSkillName, jumpToSkillInUniverse, clearMindFocus]
  );

  return (
    <MindFocusContext.Provider value={value}>
      {children}
    </MindFocusContext.Provider>
  );
};
