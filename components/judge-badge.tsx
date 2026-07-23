'use client';

import React, { useState } from 'react';
import { useJudge } from '../context/judge-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ShieldAlert, Cpu, Sparkles, TrendingUp, Info, ChevronDown, ChevronUp } from 'lucide-react';

interface JudgeBadgeProps {
  sectionTitle: string;
  innovation: string;
  complexity: string;
  impact: string;
  scale: string;
  researchBasis?: string;
}

export default function JudgeBadge({
  sectionTitle,
  innovation,
  complexity,
  impact,
  scale,
  researchBasis
}: JudgeBadgeProps) {
  const { isJudgeMode } = useJudge();
  const [isOpen, setIsOpen] = useState(false);

  if (!isJudgeMode) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 overflow-hidden shadow-2xl"
    >
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors select-none"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
            <Trophy className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
              Judge Evaluation Card
              <span className="text-[10px] bg-primary text-black px-1.5 py-0.5 rounded font-black tracking-normal uppercase animate-pulse">
                Active
              </span>
            </h4>
            <p className="text-xs text-muted">Technical benchmarks for: {sectionTitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-primary text-xs font-semibold">
          <span>{isOpen ? 'Collapse Metrics' : 'Expand Metrics'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-white/5 bg-background/50 backdrop-blur-md"
          >
            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary font-semibold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>Innovation / Novelty</span>
                </div>
                <p className="text-xs text-slate-300 pl-5 leading-relaxed">{innovation}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-secondary font-semibold text-xs uppercase tracking-wider">
                  <Cpu className="w-3.5 h-3.5 text-secondary" />
                  <span>Technical Complexity</span>
                </div>
                <p className="text-xs text-slate-300 pl-5 leading-relaxed">{complexity}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-accent font-semibold text-xs uppercase tracking-wider">
                  <ShieldAlert className="w-3.5 h-3.5 text-accent" />
                  <span>Real-World Impact</span>
                </div>
                <p className="text-xs text-slate-300 pl-5 leading-relaxed">{impact}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                  <TrendingUp className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Potential Scale</span>
                </div>
                <p className="text-xs text-slate-300 pl-5 leading-relaxed">{scale}</p>
              </div>

              {researchBasis && (
                <div className="md:col-span-2 pt-2 border-t border-white/5 space-y-1">
                  <div className="flex items-center gap-2 text-purple-400 font-semibold text-xs uppercase tracking-wider">
                    <Info className="w-3.5 h-3.5 text-purple-400" />
                    <span>Academic Research Basis</span>
                  </div>
                  <p className="text-xs text-slate-300 pl-5 leading-relaxed italic">{researchBasis}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
