import { useState, useCallback } from 'react';
import { MindFocusContext } from './useMindFocus';

export const MindFocusProvider = ({ children }) => {
  const [focusedSkillId, setFocusedSkillId] = useState(null);
  const [focusedSkillName, setFocusedSkillName] = useState(null);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const jumpToProjectsForSkill = useCallback(
    (skill) => {
      setFocusedSkillId(skill.id);
      setFocusedSkillName(skill.name);
      scrollToSection('projects');
    },
    [scrollToSection]
  );

  const jumpToSkillInUniverse = useCallback(
    (skillId, skillName = null) => {
      setFocusedSkillId(skillId);
      setFocusedSkillName(skillName);
      scrollToSection('skills');
    },
    [scrollToSection]
  );

  const clearMindFocus = useCallback(() => {
    setFocusedSkillId(null);
    setFocusedSkillName(null);
  }, []);

  return (
    <MindFocusContext.Provider
      value={{
        focusedSkillId,
        focusedSkillName,
        setFocusedSkillId,
        jumpToProjectsForSkill,
        jumpToSkillInUniverse,
        clearMindFocus,
      }}
    >
      {children}
    </MindFocusContext.Provider>
  );
};
