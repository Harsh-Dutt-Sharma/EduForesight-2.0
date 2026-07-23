'use client';

import React from 'react';
import { useJudge } from '../context/judge-context';
import { motion } from 'framer-motion';
import { Trophy, HelpCircle } from 'lucide-react';

export default function JudgeToggle() {
  const { isJudgeMode, toggleJudgeMode } = useJudge();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {isJudgeMode && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          className="glassmorphism max-w-xs p-4 rounded-xl border-primary/20 text-xs text-muted mb-2 shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="w-4 h-4 text-primary animate-pulse" />
            <span className="font-semibold text-white uppercase tracking-wider">Judge Mode Active</span>
          </div>
          <p className="leading-relaxed">
            Look for the <span className="text-primary font-semibold">Neon Badges</span> across dashboards highlighting innovation, technical complexity, and research benchmarks.
          </p>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleJudgeMode}
        className={`flex items-center gap-2.5 px-4 py-3 rounded-full font-medium text-sm transition-all duration-300 shadow-xl cursor-pointer ${
          isJudgeMode
            ? 'bg-primary text-background font-bold border border-primary shadow-primary/30 glow-primary'
            : 'glassmorphism text-white border-white/10 hover:border-secondary/40 hover:shadow-secondary/15'
        }`}
      >
        <Trophy className={`w-4 h-4 ${isJudgeMode ? 'text-background' : 'text-primary'}`} />
        <span>Judge Mode</span>
        <span
          className={`w-2 h-2 rounded-full ${
            isJudgeMode ? 'bg-background animate-ping' : 'bg-muted'
          }`}
        />
      </motion.button>
    </div>
  );
}
