'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { mockStudents, Student } from '../../../data/mock-students';
import { generateFailureChain, FailureChainNode } from '../../../services/simulation-engine';
import { 
  GitFork, 
  HelpCircle, 
  ArrowRight,
  TrendingDown, 
  AlertOctagon, 
  Building,
  User,
  HeartHandshake,
  Search,
  Sparkles,
  ArrowDown,
  Info,
  Clock,
  Download,
  FileText
} from 'lucide-react';
import JudgeBadge from '../../../components/judge-badge';

function ChainBreakerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedStudent, setSelectedStudent] = useState<Student>(mockStudents[1]); // Default to Rahul Verma (critical)
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNodeId, setActiveNodeId] = useState<string>('chain-node-1');
  
  // PDF Report simulation state
  const [exportingReport, setExportingReport] = useState<string | null>(null);

  // Sync selected student with query param if present
  useEffect(() => {
    const queryId = searchParams.get('studentId');
    if (queryId) {
      const match = mockStudents.find(s => s.id === queryId);
      if (match) {
        setSelectedStudent(match);
      }
    }
  }, [searchParams]);

  const chainNodes = generateFailureChain(selectedStudent);
  const activeNode = chainNodes.find(n => n.id === activeNodeId) || chainNodes[0];

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    router.replace(`/dashboard/chain-breaker?studentId=${student.id}`);
    setActiveNodeId('chain-node-1'); // Reset to first node
  };

  const filteredStudents = mockStudents.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const triggerExport = (type: string) => {
    setExportingReport(type);
    setTimeout(() => {
      setExportingReport(null);
      const element = document.createElement("a");
      const file = new Blob([
        `==================================================\n`,
        `EDUFORESIGHT AI - CAUSAL NODE ANALYSIS REPORT\n`,
        `REPORT TYPE: ${type.toUpperCase()}\n`,
        `STUDENT: ${selectedStudent.name} (${selectedStudent.id})\n`,
        `GENERATED ON: ${new Date().toLocaleString()}\n`,
        `==================================================\n\n`,
        `CAUSAL PROPAGATION DIAGNOSIS:\n`,
        `Each node represents a causal transition point. Intercepting a link breaks the downstream failures.\n\n`,
        chainNodes.map((n, i) => {
          return `${i + 1}. ${n.label.toUpperCase()} (${n.probability}% Likelihood - Status: ${n.status.toUpperCase()})\n` +
                 `   - Evidence: ${n.details.evidence}\n` +
                 `   - Cause: ${n.details.cause}\n` +
                 `   - Impact: ${n.details.impact}\n` +
                 `   - Institution Protocol: ${n.details.institutionAction}\n` +
                 `   - Student Protocol: ${n.details.studentAction}\n` +
                 `   - Parent Protocol: ${n.details.parentAction}\n` +
                 `   - Causal Breaker Impact: ${n.details.expectedImprovement}\n\n`;
        }).join('---\n'),
        `==================================================\n`,
        `RETAINED REVENUE YIELD PROJECTION: +$18,000 / term on success\n`,
        `CONFIDENTIAL RETENTION TEAM DOCUMENT - V4.2`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${selectedStudent.name.replace(' ', '_')}_Causal_Break_Report.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* JUDGE BADGE */}
      <JudgeBadge
        sectionTitle="Failure Chain Breaker Causal Graph"
        innovation="Interactive directed acyclic graph (DAG) representing student dropout as a longitudinal, causal process."
        complexity="Uses reactive SVG node mapping with dash-array animation vectors synchronized to conditional parameter states."
        impact="Pinpoints specific failure links (e.g. attendance drop triggering anxiety), helping advisors intervene before the dropout endpoint is reached."
        scale="Scales from single student models to department-wide cohort summaries of pipeline failure frequencies."
        researchBasis="Pearl's Causal Algebra establishes structural equations. By clickable node overrides, this page lets administrators inspect recommendations for breaking individual links."
      />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <GitFork className="w-7 h-7 text-secondary" />
            Failure Chain Breaker
          </h1>
          <p className="text-sm text-muted font-medium">Dropout is a process, not an event. Inspect the causal sequence and deploy breaker protocols at active nodes.</p>
        </div>
      </div>

      {/* TWO COLUMN INTERACTIVE PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Student Selector & Flowchart */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SEARCH & STUDENT SELECT CARD */}
          <div className="glassmorphism p-4 rounded-xl border-white/5 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <img src={selectedStudent.photo} alt={selectedStudent.name} className="w-10 h-10 rounded-full border border-white/10 bg-slate-800" />
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Analyzing Student</span>
                <span className="font-bold text-sm text-white">{selectedStudent.name} ({selectedStudent.id})</span>
              </div>
            </div>

            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2" />
              <input
                type="text"
                placeholder="Search student profile..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#050816] border border-white/5 rounded-lg py-1.5 pl-9 pr-4 text-xs focus:outline-none placeholder-slate-500 text-white"
              />
              {searchQuery && (
                <div className="absolute top-10 left-0 right-0 max-h-48 overflow-y-auto bg-[#0F172A] border border-white/10 rounded-lg shadow-2xl z-20 p-1 space-y-1">
                  {filteredStudents.slice(0, 5).map(s => (
                    <button
                      key={s.id}
                      onClick={() => {
                        handleSelectStudent(s);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-2 hover:bg-white/5 rounded text-xs text-slate-200 block"
                    >
                      {s.name} ({s.id}) - {s.status}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* VISUAL PIPELINE GRAPH */}
          <div className="glassmorphism p-6 rounded-xl border-white/5 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Interactive Causal DAG</h3>
                <p className="text-xs text-slate-400">Click on any node to expand its cause, evidence logs, and specific breaker action protocols.</p>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 block" /> Active (≥70%)</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500 block" /> Warning (40-69%)</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-green-500 block" /> Dormant (&lt;40%)</span>
              </div>
            </div>

            {/* PIPELINE NODES (FLOW CHART LAYOUT WITH SVG CONNECTOR ARROWS) */}
            <div className="flex flex-col items-center py-6 space-y-4 relative">
              {chainNodes.map((node, index) => {
                const isActive = activeNodeId === node.id;
                const statusColor = node.status === 'active' ? 'border-red-500 text-red-400 bg-red-950/20 shadow-red-900/10' : 
                                    node.status === 'warning' ? 'border-yellow-500 text-yellow-400 bg-yellow-950/20 shadow-yellow-900/10' : 
                                    'border-green-500 text-green-400 bg-green-950/20 shadow-green-900/10';
                
                const dotColor = node.status === 'active' ? 'bg-red-500' : 
                                  node.status === 'warning' ? 'bg-yellow-500' : 
                                  'bg-green-500';

                return (
                  <React.Fragment key={node.id}>
                    {/* Node Card */}
                    <motion.div
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveNodeId(node.id)}
                      className={`w-full max-w-lg p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300 relative ${
                        isActive 
                          ? 'border-secondary bg-white/10 ring-2 ring-secondary/30 shadow-secondary/15 shadow-xl' 
                          : 'border-white/5 bg-white/5 hover:bg-white/8 hover:border-white/10 shadow-md'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border ${statusColor}`}>
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white leading-normal">{node.label}</h4>
                          <span className="text-[10px] text-slate-400">Causal Node Likelihood</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className={`text-sm font-extrabold block ${
                            node.status === 'active' ? 'text-red-400' : 
                            node.status === 'warning' ? 'text-yellow-400' : 
                            'text-green-400'
                          }`}>
                            {node.probability}%
                          </span>
                          <span className="text-[9px] uppercase font-bold text-slate-500 block">Probability</span>
                        </div>
                        
                        <div className={`w-2.5 h-2.5 rounded-full ${dotColor} ${node.status === 'active' ? 'animate-ping' : ''}`} />
                      </div>
                    </motion.div>

                    {/* Interactive connecting SVG Arrow */}
                    {index < chainNodes.length - 1 && (
                      <div className="flex justify-center items-center h-8 relative w-full">
                        <svg className="w-10 h-8" viewBox="0 0 40 32">
                          <line 
                            x1="20" y1="0" x2="20" y2="28" 
                            stroke={
                              node.status === 'active' ? '#EF4444' : 
                              node.status === 'warning' ? '#F59E0B' : 
                              '#A3FF12'
                            } 
                            strokeWidth="2.5" 
                            strokeDasharray={node.status === 'active' ? '4 4' : 'none'}
                            className={node.status === 'active' ? 'animate-dash-scroll' : ''}
                          />
                          <polygon 
                            points="16,22 24,22 20,30" 
                            fill={
                              node.status === 'active' ? '#EF4444' : 
                              node.status === 'warning' ? '#F59E0B' : 
                              '#A3FF12'
                            } 
                          />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Node Detail Inspector */}
        <div className="space-y-6">
          
          {/* DETAIL INSPECTOR CARD */}
          <div className="glassmorphism p-6 rounded-xl border-white/5 space-y-6 sticky top-24 min-h-[580px] flex flex-col justify-between overflow-hidden">
            
            {exportingReport && (
              <div className="absolute inset-0 bg-[#050816]/95 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-xs font-bold text-white gap-2">
                <div className="w-5 h-5 rounded-full border-t-2 border-primary animate-spin" />
                <span>Assembling Causal Dossier...</span>
              </div>
            )}
            
            <div className="space-y-5">
              
              <div className="border-b border-white/5 pb-4">
                <span className="text-[10px] font-bold text-secondary uppercase block mb-1">Causal Node Details</span>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{activeNode.label}</h3>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase ${
                    activeNode.status === 'active' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                    activeNode.status === 'warning' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' : 
                    'bg-green-500/10 text-green-400 border border-green-500/20'
                  }`}>
                    {activeNode.status} Node
                  </span>
                </div>
              </div>

              {/* Evidence details */}
              <div className="space-y-1">
                <span className="text-[9px] text-accent font-black uppercase tracking-wider block">Observed Evidence</span>
                <div className="text-xs text-accent bg-accent/5 p-3 border border-accent/20 rounded-lg font-semibold flex items-start gap-1.5">
                  <Info className="w-4.5 h-4.5 text-accent flex-shrink-0 mt-0.5" />
                  <span>{activeNode.details.evidence}</span>
                </div>
              </div>

              {/* Causes details */}
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Causal Diagnosis</span>
                <p className="text-xs text-slate-300 leading-relaxed bg-[#050816] p-3 border border-white/5 rounded-lg">
                  {activeNode.details.cause}
                </p>
              </div>

              {/* Cascade details */}
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Downstream Cascade Impact</span>
                <p className="text-xs text-slate-350 leading-relaxed pl-1">
                  {activeNode.details.impact}
                </p>
              </div>

              {/* Breaker Protocols */}
              <div className="space-y-3.5 pt-2 border-t border-white/5">
                <span className="text-[10px] text-secondary font-extrabold uppercase tracking-wider block">Breaker Action Protocols</span>
                
                <div className="space-y-3">
                  
                  <div className="flex items-start gap-2.5 text-xs">
                    <div className="p-1 rounded bg-primary/10 text-primary border border-primary/20 mt-0.5 flex-shrink-0">
                      <Building className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Institution Protocol</span>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{activeNode.details.institutionAction}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs">
                    <div className="p-1 rounded bg-secondary/10 text-secondary border border-secondary/20 mt-0.5 flex-shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Student Protocol</span>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{activeNode.details.studentAction}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-xs">
                    <div className="p-1 rounded bg-accent/10 text-accent border border-accent/20 mt-0.5 flex-shrink-0">
                      <HeartHandshake className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-bold text-white block">Parent Protocol</span>
                      <p className="text-slate-400 text-[11px] leading-relaxed">{activeNode.details.parentAction}</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Expected Improvement */}
              <div className="p-3 bg-primary/5 border border-primary/20 rounded-xl space-y-0.5">
                <span className="text-[9px] font-black text-primary uppercase tracking-widest flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary animate-pulse" />
                  PROJECTED INTERVENTION IMPACT
                </span>
                <p className="text-[11px] text-slate-350 leading-relaxed font-semibold">
                  {activeNode.details.expectedImprovement}
                </p>
              </div>

            </div>

            {/* AI Policy Recommendation footer */}
            <div className="space-y-2 pt-2">
              <div className="p-3 bg-secondary/5 border border-secondary/25 rounded-xl space-y-0.5">
                <span className="text-[9px] font-black text-secondary uppercase tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                  AI POLICY RECOMMENDED BREAKER
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                  {activeNode.details.policyRecommendation}
                </p>
              </div>

              <button 
                onClick={() => triggerExport("Causal Node Report")}
                className="w-full py-2.5 rounded-lg bg-primary hover:scale-[1.01] transition-transform text-black font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-primary/10"
              >
                <Download className="w-4 h-4" />
                Generate Causal Report
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

// Wrapper with Suspense to satisfy static compilation with searchParams
export default function ChainBreakerPage() {
  return (
    <Suspense fallback={
      <div className="w-full h-full flex flex-col items-center justify-center py-20 text-sm text-muted">
        <div className="w-8 h-8 rounded-full border-t-2 border-secondary animate-spin mb-4" />
        Generating failure chain vectors...
      </div>
    }>
      <ChainBreakerContent />
    </Suspense>
  );
}
