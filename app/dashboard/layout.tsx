'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useJudge } from '../../context/judge-context';
import { 
  LayoutDashboard, 
  Sliders, 
  GitFork, 
  EyeOff, 
  BarChart3, 
  Trophy,
  Menu,
  X,
  ArrowLeft,
  Bell,
  Search,
  MessageSquare,
  Send,
  Sparkles,
  ArrowDown,
  Users,
  PlayCircle
} from 'lucide-react';

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  badge?: string;
  color: string;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isJudgeMode } = useJudge();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Chatbot state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([
    { role: 'assistant', content: 'Hello! I am your EduForesight AI Decision Assistant. Ask me questions about student risks, comparisons, causal chains, or policies.' }
  ]);

  // Dynamic role determination
  let currentRole = 'admin';
  if (pathname.startsWith('/dashboard/student')) currentRole = 'student';
  else if (pathname.startsWith('/dashboard/faculty')) currentRole = 'faculty';
  else if (pathname.startsWith('/dashboard/counselor')) currentRole = 'counselor';
  else if (pathname.startsWith('/dashboard/policy')) currentRole = 'policy';
  else if (pathname.startsWith('/dashboard/admin')) currentRole = 'admin';

  let navigation: SidebarItem[] = [];

  if (currentRole === 'student') {
    navigation = [
      { name: 'Student Overview', href: '/dashboard/student', icon: LayoutDashboard, color: 'text-primary' },
    ];
  } else if (currentRole === 'faculty') {
    navigation = [
      { name: 'Faculty Classroom', href: '/dashboard/faculty', icon: LayoutDashboard, color: 'text-primary' },
    ];
  } else if (currentRole === 'counselor') {
    navigation = [
      { name: 'Counseling Interventions', href: '/dashboard/counselor', icon: LayoutDashboard, color: 'text-primary' },
      { name: 'Decision Replay', href: '/dashboard/decision-replay', icon: PlayCircle, badge: 'Sim', color: 'text-accent' },
    ];
  } else if (currentRole === 'policy') {
    navigation = [
      { name: 'Policy Intelligence', href: '/dashboard/policy', icon: BarChart3, color: 'text-yellow-400' },
      { name: 'Decision Replay', href: '/dashboard/decision-replay', icon: PlayCircle, badge: 'Sim', color: 'text-accent' },
    ];
  } else {
    // Admin (default warning systems)
    navigation = [
      { name: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard, color: 'text-primary' },
      { name: 'Counterfactual Analysis', href: '/dashboard/counterfactual', icon: Sliders, badge: 'Hero', color: 'text-primary' },
      { name: 'Failure Chain Breaker', href: '/dashboard/chain-breaker', icon: GitFork, badge: 'Causal', color: 'text-secondary' },
      { name: 'Silent Student Detector', href: '/dashboard/silent-detector', icon: EyeOff, badge: 'Soft Warning', color: 'text-accent' },
      { name: 'Policy Lab Simulation', href: '/dashboard/policy', icon: BarChart3, color: 'text-yellow-400' },
      { name: 'AI Decision Replay', href: '/dashboard/decision-replay', icon: PlayCircle, badge: 'Flagship', color: 'text-accent' },
    ];
  }

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user' as const, content: text };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      const lower = text.toLowerCase();
      
      if (lower.includes("rahul") && lower.includes("priya")) {
        replyText = "Comparative Causal Analysis:\n\n* **Priya Sharma** (STU-201) maintains an optimal trajectory (5% risk score) with a 3.85 GPA, 95% attendance, and active participation in mentorship and student clubs.\n* **Rahul Verma** (STU-202) is in a critical disengagement state (82% risk score) with a 2.10 GPA, 62% attendance, and severe daily commute hurdles (24km). \n\nRecommended: Apply transport subsidies and a financial scholarship to Rahul to replicate Priya's baseline stability.";
      } else if (lower.includes("rahul")) {
        replyText = "**Rahul Verma** (STU-202) presents a **Critical Attrition Risk (82% probability)**. \n\nPrimary vectors of disengagement:\n1. **Attendance Drop**: Currently at 62% due to a 24km daily commute.\n2. **Financial Stress**: Household income is $24,000 with 0% scholarship coverage.\n3. **Academic Anxiety**: Self-reported wellness is 3/10 with missed assignments (55%).\n\nRecommended breaker: $150k scholarship budget extension + transport shuttles.";
      } else if (lower.includes("priya")) {
        replyText = "**Priya Sharma** (STU-201) is currently **Stable (5% dropout probability)**. \n\nKey strengths:\n1. **High Academic Integration**: 3.85 GPA and 92% average assignments score.\n2. **High Social Integration**: Active member of campus clubs and mentorship networks.\n3. **Regular Attendance**: Consistent 95% presence in lectures.\n\nNo clinical interventions required.";
      } else if (lower.includes("summarize") || lower.includes("intervention")) {
        replyText = "Causal Interventions Summary:\n\n1. **Academic Interventions**: Enrolling in peer-tutoring cells, pass/fail grading limits, and homework laboratories (+18% risk reduction).\n2. **Financial Interventions**: High-need emergency grants and transit subsidies (+22% risk reduction).\n3. **Wellness Interventions**: Assigning senior student mentors and booking counselor sessions (+25% risk reduction).";
      } else if (lower.includes("parent")) {
        replyText = "Parental Support Advice Protocol:\n\n* **Commute support**: Assist in transport buffers for long-distance students.\n* **Stress De-escalation**: Avoid focus on grading output; emphasize growth mindsets.\n* **Cooperative recovery**: Meet with coordinators to sign study-hours agreements.";
      } else if (lower.includes("causal") || lower.includes("chain")) {
        replyText = "The Dropout Failure DAG consists of 6 cascading nodes:\n\nFinancial Stress ➔ Attendance Drop ➔ Academic Anxiety ➔ Confidence Loss ➔ Isolation ➔ Dropout.\n\nClick on nodes inside the **Failure Chain Breaker** dashboard to inspect evidence logs and trigger specific breaker codes.";
      } else if (lower.includes("policy") || lower.includes("recommend")) {
        replyText = "Recommended Macro Retention Policy:\n\n1. Establish a **$150,000 Scholarship Budget** for low-income students.\n2. Set compulsory attendance flags at **75%** (compiling online hybrid streams).\n3. Fund **$40,000 Transport Shuttles** to capture commuter cohorts.\n4. Allocate **$60,000 for Counseling staff** to run wellness telemetry apps.";
      } else {
        replyText = "I am the EduForesight AI assistant. I can query our 50-student database and provide causal explanations. Try asking me:\n\n* 'Why is Rahul high risk?'\n* 'Compare Rahul and Priya.'\n* 'Summarize interventions.'\n* 'Explain the causal chain.'\n* 'Recommend policy.'";
      }

      setChatMessages(prev => [...prev, { role: 'assistant', content: replyText }]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="flex h-screen bg-[#050816] text-white overflow-hidden font-sans">
      
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 border-r border-white/5 bg-[#050816]/90 backdrop-blur-xl p-6 flex-shrink-0 justify-between">
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-gradient-to-tr from-accent via-secondary to-primary flex items-center justify-center font-bold text-black text-xs shadow-md">
                EF
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1.5">
                EduForesight <span className="text-[10px] text-primary font-bold border border-primary/20 bg-primary/5 px-1 rounded">V4.2</span>
              </span>
            </Link>
          </div>

          {/* Back Links */}
          <div className="flex flex-col gap-2">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-xs font-semibold text-muted hover:text-white transition-colors py-1.5 px-2.5 rounded-lg bg-white/5 border border-white/5 w-fit"
            >
              <ArrowLeft className="w-3 h-3" />
              Back to Website
            </Link>

            <Link 
              href="/roles" 
              className="flex items-center gap-2 text-xs font-bold text-primary hover:text-white transition-colors py-1.5 px-2.5 rounded-lg bg-primary/10 border border-primary/20 w-fit"
            >
              <Users className="w-3.5 h-3.5 text-primary" />
              Change User Role
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-4">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-extrabold px-3 block mb-2">
              Decision Intelligence Modules
            </span>
            {navigation.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-all group ${
                    active 
                      ? 'bg-white/10 text-white font-bold border-l-2 border-primary shadow-inner' 
                      : 'text-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? 'text-primary' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider ${
                      item.badge === 'Hero' ? 'bg-primary/10 text-primary border border-primary/20' : 
                      item.badge === 'Causal' ? 'bg-secondary/10 text-secondary border border-secondary/20' :
                      'bg-accent/10 text-accent border border-accent/20'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-white/5 space-y-4">
          {isJudgeMode && (
            <div className="p-3.5 bg-primary/5 border border-primary/20 rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-primary text-xs font-bold">
                <Trophy className="w-3.5 h-3.5 animate-pulse" />
                JUDGE ASSESSMENT
              </div>
              <p className="text-[10px] text-muted leading-relaxed">
                Platform is loaded with technical overlays highlighting design value and architecture metrics.
              </p>
            </div>
          )}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent text-sm border border-accent/20">
              AC
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Admin Console</h4>
              <p className="text-[10px] text-muted">admin@eduforesight.edu</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-[#050816]/90 backdrop-blur-xl z-30 px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary text-black font-extrabold flex items-center justify-center text-xs">
            EF
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white">EduForesight</span>
        </Link>
        
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 rounded-lg bg-white/5 border border-white/5 text-slate-400 hover:text-white"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-0 top-16 bg-[#050816] z-20 flex flex-col p-6 justify-between border-r border-white/5"
          >
            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <Link 
                  href="/" 
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-xs font-semibold text-muted py-1.5 px-2.5 rounded-lg bg-white/5 border border-white/5 w-fit"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Website
                </Link>

                <Link 
                  href="/roles" 
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-xs font-bold text-primary py-1.5 px-2.5 rounded-lg bg-primary/10 border border-primary/20 w-fit"
                >
                  <Users className="w-3.5 h-3.5 text-primary" />
                  Change User Role
                </Link>
              </div>

              <nav className="space-y-1.5">
                {navigation.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-3.5 rounded-lg text-sm font-medium transition-all ${
                        active 
                          ? 'bg-white/10 text-white font-bold border-l-2 border-primary' 
                          : 'text-muted hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${active ? 'text-primary' : 'text-slate-400'}`} />
                        <span>{item.name}</span>
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent text-sm">
                AC
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Admin Console</h4>
                <p className="text-[10px] text-muted">admin@eduforesight.edu</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DASHBOARD CONTENT BODY */}
      <div className="flex-1 flex flex-col min-w-0 lg:h-full pt-16 lg:pt-0 relative">
        
        {/* HEADER TOP BAR */}
        {pathname !== '/dashboard/decision-replay' && (
          <header className="hidden lg:flex h-16 border-b border-white/5 px-8 justify-between items-center flex-shrink-0 bg-[#050816]/40 backdrop-blur-md relative z-10">
            
            {/* Dashboard Title or path summary */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted font-medium">Platform Console</span>
              <span className="text-muted text-xs">/</span>
              <span className="text-xs font-semibold text-white capitalize">
                {pathname === '/dashboard' ? 'Overview' : pathname.split('/').pop()?.replace('-', ' ')}
              </span>
            </div>

            {/* Quick Actions / Notifications / Search */}
            <div className="flex items-center gap-6">
              
              {/* Mock Search */}
              <div className="relative w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input 
                  type="text" 
                  placeholder="Search students, indicators..." 
                  disabled
                  className="w-full bg-white/5 border border-white/5 rounded-full py-1.5 pl-9 pr-4 text-xs focus:outline-none placeholder-slate-500 cursor-not-allowed text-white"
                />
              </div>

              {/* Mock Notifications */}
              <div className="relative cursor-pointer hover:text-primary transition-colors p-1 rounded-lg bg-white/5 border border-white/5">
                <Bell className="w-4 h-4 text-slate-400" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
              </div>

              <div className="h-6 w-[1px] bg-white/5" />

              <div className="text-xs font-semibold text-muted bg-[#050816] px-3 py-1.5 border border-white/5 rounded-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                System Status: Synced
              </div>
            </div>
          </header>
        )}

        {/* PAGE INJECTOR */}
        <main className={`flex-1 relative z-0 ${pathname === '/dashboard/decision-replay' ? 'p-0 overflow-hidden' : 'p-6 md:p-8 overflow-y-auto'}`}>
          {children}
        </main>

        {/* FLOATING AI ASSISTANT CHATBOT */}
        <div className="fixed bottom-20 right-6 z-40 flex flex-col items-end">
          <AnimatePresence>
            {chatOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                className="w-80 sm:w-96 h-[450px] bg-[#0B132B] border border-white/10 rounded-2xl flex flex-col shadow-2xl overflow-hidden mb-3 relative"
              >
                {/* Chat Header */}
                <div className="p-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-[#0B132B] border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded bg-primary/20">
                      <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">EduForesight AI</h4>
                      <span className="text-[9px] text-slate-450 block font-semibold">Causal Inference Copilot</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setChatOpen(false)}
                    className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Messages Log */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-[#0B132B] to-[#050816]">
                  {chatMessages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
                        m.role === 'user' 
                          ? 'bg-primary text-black font-semibold rounded-tr-none' 
                          : 'glassmorphism border-white/5 text-slate-200 rounded-tl-none whitespace-pre-line'
                      }`}>
                        {m.content}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="glassmorphism border-white/5 text-slate-400 rounded-xl rounded-tl-none p-3 text-xs flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-150" />
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-300" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Presets Drawer */}
                <div className="p-2 border-t border-white/5 bg-[#090F24]/90 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
                  <button 
                    onClick={() => handleSend("Why is Rahul high risk?")}
                    className="px-2.5 py-1 rounded bg-[#050816] hover:bg-white/5 text-[10px] text-slate-300 font-bold border border-white/5 cursor-pointer flex-shrink-0"
                  >
                    Why is Rahul high risk?
                  </button>
                  <button 
                    onClick={() => handleSend("Compare Rahul and Priya.")}
                    className="px-2.5 py-1 rounded bg-[#050816] hover:bg-white/5 text-[10px] text-slate-300 font-bold border border-white/5 cursor-pointer flex-shrink-0"
                  >
                    Compare Rahul/Priya
                  </button>
                  <button 
                    onClick={() => handleSend("Explain the causal chain.")}
                    className="px-2.5 py-1 rounded bg-[#050816] hover:bg-white/5 text-[10px] text-slate-300 font-bold border border-white/5 cursor-pointer flex-shrink-0"
                  >
                    Causal DAG Chain
                  </button>
                  <button 
                    onClick={() => handleSend("Recommend policy.")}
                    className="px-2.5 py-1 rounded bg-[#050816] hover:bg-white/5 text-[10px] text-slate-300 font-bold border border-white/5 cursor-pointer flex-shrink-0"
                  >
                    Policy Advice
                  </button>
                </div>

                {/* Text Form Input */}
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend(chatInput); }}
                  className="p-3 bg-[#090F24] border-t border-white/5 flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Ask Causal Copilot..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    className="flex-1 bg-[#050816] border border-white/5 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none placeholder-slate-500"
                  />
                  <button 
                    type="submit"
                    className="p-2 rounded-lg bg-primary text-black hover:scale-105 transition-transform flex items-center justify-center cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle Bubble Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(!chatOpen)}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl cursor-pointer relative z-50 transition-all duration-300 ${
              chatOpen 
                ? 'bg-primary text-black shadow-primary/20 border border-primary' 
                : 'glassmorphism text-white border-white/10 hover:border-secondary/40'
            }`}
          >
            {chatOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 text-primary" />}
          </motion.button>
        </div>

      </div>

    </div>
  );
}
