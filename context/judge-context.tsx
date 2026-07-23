'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface JudgeContextType {
  isJudgeMode: boolean;
  toggleJudgeMode: () => void;
}

const JudgeContext = createContext<JudgeContextType | undefined>(undefined);

export function JudgeProvider({ children }: { children: React.ReactNode }) {
  const [isJudgeMode, setIsJudgeMode] = useState<boolean>(false);

  // Sync state with localStorage if client-side
  useEffect(() => {
    const saved = localStorage.getItem('eduforesight_judge_mode');
    if (saved === 'true') {
      setIsJudgeMode(true);
    }
  }, []);

  const toggleJudgeMode = () => {
    setIsJudgeMode((prev) => {
      const next = !prev;
      localStorage.setItem('eduforesight_judge_mode', String(next));
      return next;
    });
  };

  return (
    <JudgeContext.Provider value={{ isJudgeMode, toggleJudgeMode }}>
      {children}
    </JudgeContext.Provider>
  );
}

export function useJudge() {
  const context = useContext(JudgeContext);
  if (context === undefined) {
    throw new Error('useJudge must be used within a JudgeProvider');
  }
  return context;
}
