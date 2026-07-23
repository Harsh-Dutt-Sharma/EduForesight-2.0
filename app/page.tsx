'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Activity, 
  BookOpen, 
  ShieldCheck, 
  TrendingUp, 
  Award,
  Users,
  Compass,
  Zap
} from 'lucide-react';

interface CounterProps {
  value: string;
  duration?: number;
  suffix?: string;
}

const Counter = ({ value, duration = 2, suffix = "" }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

export default function LandingPage() {
  const [sliderVal, setSliderVal] = useState(70); // Attendance slider on landing page
  const [mockRisk, setMockRisk] = useState(62);

  // Live mini risk simulator for landing page
  useEffect(() => {
    // Inverse relationship: higher attendance = lower risk
    const newRisk = Math.max(5, Math.min(95, Math.round(98 - (sliderVal * 0.9) - 10)));
    setMockRisk(newRisk);
  }, [sliderVal]);

  return (
    <div className="w-full min-h-screen bg-[#050816] text-white flex flex-col font-sans select-none">
      
      {/* HEADER NAVBAR */}
      <header className="w-full py-5 px-6 md:px-12 flex justify-between items-center border-b border-white/5 backdrop-blur-md sticky top-0 z-40 bg-[#050816]/75">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent via-secondary to-primary flex items-center justify-center font-bold text-black text-sm shadow-lg shadow-accent/20">
            EF
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">
            EduForesight <span className="text-primary font-medium text-sm">AI</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <Link href="/about" className="hover:text-white transition-colors">Research & Mission</Link>
          <Link href="/team" className="hover:text-white transition-colors">Team</Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">Platform Demo</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard" 
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-black font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 glow-primary cursor-pointer hover:scale-[1.02]"
          >
            Launch Platform
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 overflow-hidden md:min-h-[85vh] w-full">
        
        {/* Floating background particles */}
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-60" />
        <div className="absolute w-[350px] h-[350px] bg-primary/5 rounded-full blur-[80px] top-1/4 left-1/4 animate-pulse-slow pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] bottom-1/4 right-1/4 animate-pulse-slow pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism text-xs font-semibold tracking-wider text-secondary uppercase border-secondary/20"
          >
            <Zap className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Next-Generation Decision Intelligence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight"
          >
            Simulating Futures. <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent glow-text-primary">
              Preventing Dropouts.
            </span> <br />
            Saving Potential.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
          >
            EduForesight AI is a decision intelligence platform for universities. We model dropout risks as processes, not static events—empowering administrators with counterfactual simulations and chain-breaker interventions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
          >
            <Link
              href="/dashboard"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-black font-extrabold text-base transition-all duration-300 hover:shadow-xl hover:shadow-secondary/25 cursor-pointer hover:scale-[1.02]"
            >
              Access Admin Console
              <ArrowRight className="w-5 h-5 text-black" />
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/10 glassmorphism text-white font-medium hover:border-white/20 transition-all hover:bg-white/5 cursor-pointer"
            >
              Read Research Paper
            </Link>
          </motion.div>
        </div>

        {/* HERO INTERACTIVE COMPONENT - Live counterfactual widget preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative z-10 w-full max-w-4xl mt-16 px-4"
        >
          <div className="glassmorphism p-6 md:p-8 rounded-2xl border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="text-left space-y-4">
                <div className="inline-block px-3 py-1 rounded bg-secondary/10 border border-secondary/20 text-xs font-semibold text-secondary">
                  Platform Live Simulator
                </div>
                <h3 className="text-xl md:text-2xl font-bold">Try Counterfactual Modeling</h3>
                <p className="text-sm text-muted">
                  Slide the attendance level to simulate how student engagement updates the retention risk index dynamically.
                </p>
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-400">Class Attendance Rate</span>
                    <span className="text-primary font-bold">{sliderVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="100"
                    value={sliderVal}
                    onChange={(e) => setSliderVal(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none bg-slate-800 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                    <span>Critical disengagement (30%)</span>
                    <span>Fully present (100%)</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#050816]/80 border border-white/5 rounded-xl p-6 flex flex-col justify-center items-center relative min-h-[180px]">
                <div className="space-y-1 text-center">
                  <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Simulated Dropout Likelihood</span>
                  <div className={`text-5xl md:text-6xl font-black transition-colors duration-300 ${
                    mockRisk > 65 ? 'text-red-400 font-black' : mockRisk > 35 ? 'text-yellow-400 font-bold' : 'text-primary font-black'
                  }`}>
                    {mockRisk}%
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded font-bold uppercase ${
                    mockRisk > 65 ? 'bg-red-400/10 text-red-400 border border-red-400/20' : 
                    mockRisk > 35 ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20' : 
                    'bg-primary/10 text-primary border border-primary/20'
                  }`}>
                    {mockRisk > 65 ? 'Critical Risk Threshold' : mockRisk > 35 ? 'Action Required' : 'Optimal Stable State'}
                  </span>
                </div>

                <div className="w-full mt-6 border-t border-white/5 pt-4 flex justify-between items-center text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-secondary animate-pulse" />
                    Causal Engine V4.2
                  </span>
                  <span>Confidence Index: 92%</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TRUSTED BY UNIVERSITIES */}
      <section className="py-12 border-y border-white/5 bg-[#050816]/30">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-6">
            Pioneering Pedagogy Inspired & Designed For Global Institutions
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-65 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="font-extrabold text-sm md:text-base tracking-widest hover:text-white transition-colors">
              STANFORD LABS
            </div>
            <div className="font-extrabold text-sm md:text-base tracking-widest hover:text-white transition-colors">
              MIT RESEARCH
            </div>
            <div className="font-extrabold text-sm md:text-base tracking-widest hover:text-white transition-colors">
              HARVARD FOUNDATION
            </div>
            <div className="font-extrabold text-sm md:text-base tracking-widest hover:text-white transition-colors">
              OXFORD ACADEMIC
            </div>
            <div className="font-extrabold text-sm md:text-base tracking-widest hover:text-white transition-colors">
              UC BERKELEY
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glassmorphism p-6 rounded-xl border-white/5 text-center space-y-2">
            <div className="text-primary p-3 rounded-lg bg-primary/10 w-fit mx-auto border border-primary/20">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black">
              <Counter value="1280" duration={1.5} />+
            </div>
            <p className="text-sm font-semibold text-white">Students Monitored</p>
            <p className="text-xs text-muted">Across 5 departments</p>
          </div>

          <div className="glassmorphism p-6 rounded-xl border-white/5 text-center space-y-2">
            <div className="text-secondary p-3 rounded-lg bg-secondary/10 w-fit mx-auto border border-secondary/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black">
              <Counter value="96" duration={1.5} suffix="%" />
            </div>
            <p className="text-sm font-semibold text-white">Retention Safety Ratio</p>
            <p className="text-xs text-muted">Exceeding national standard</p>
          </div>

          <div className="glassmorphism p-6 rounded-xl border-white/5 text-center space-y-2">
            <div className="text-accent p-3 rounded-lg bg-accent/10 w-fit mx-auto border border-accent/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black">
              <Counter value="42" duration={1.5} suffix="%" />
            </div>
            <p className="text-sm font-semibold text-white">Dropout Reduction</p>
            <p className="text-xs text-muted">Average reduction after 1 term</p>
          </div>

          <div className="glassmorphism p-6 rounded-xl border-white/5 text-center space-y-2">
            <div className="text-yellow-400 p-3 rounded-lg bg-yellow-400/10 w-fit mx-auto border border-yellow-400/20">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black">
              $<Counter value="320" duration={1.5} suffix="K" />
            </div>
            <p className="text-sm font-semibold text-white">Tuition Capital Reclaimed</p>
            <p className="text-xs text-muted">Prevented administrative attrition</p>
          </div>
        </div>
      </section>

      {/* CORE FEATURES PREVIEW */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Platform Core Architecture</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Decisions, Not Predictions.</h2>
          <p className="text-sm sm:text-base text-muted">
            Predictive dashboards tell you who might leave. Our platform tells you why they are leaving and what policy adjustments will rewrite their outcome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* FEATURE 1 */}
          <div className="glassmorphism p-8 rounded-2xl border-white/5 flex flex-col justify-between hover:border-primary/20 transition-all duration-300 group">
            <div className="space-y-4">
              <div className="p-3 bg-primary/10 border border-primary/20 text-primary w-fit rounded-lg group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Counterfactual Simulations</h3>
              <p className="text-sm text-muted leading-relaxed">
                Adjust multi-modal factors such as scholarship levels, mentorship support, study load, or mental wellness to instantly project success percentages and compare futures.
              </p>
            </div>
            <Link href="/dashboard/counterfactual" className="flex items-center gap-2 text-primary font-bold text-sm mt-8 group-hover:translate-x-1.5 transition-transform cursor-pointer">
              Launch Simulator
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* FEATURE 2 */}
          <div className="glassmorphism p-8 rounded-2xl border-white/5 flex flex-col justify-between hover:border-secondary/20 transition-all duration-300 group">
            <div className="space-y-4">
              <div className="p-3 bg-secondary/10 border border-secondary/20 text-secondary w-fit rounded-lg group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Failure Chain Breaker</h3>
              <p className="text-sm text-muted leading-relaxed">
                Model dropout as a logical pipeline. Map financial stress to transport constraints, leading to low attendance, confidence loss, anxiety, and finally disengagement.
              </p>
            </div>
            <Link href="/dashboard/chain-breaker" className="flex items-center gap-2 text-secondary font-bold text-sm mt-8 group-hover:translate-x-1.5 transition-transform cursor-pointer">
              Inspect Failure Pipeline
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* FEATURE 3 */}
          <div className="glassmorphism p-8 rounded-2xl border-white/5 flex flex-col justify-between hover:border-accent/20 transition-all duration-300 group">
            <div className="space-y-4">
              <div className="p-3 bg-accent/10 border border-accent/20 text-accent w-fit rounded-lg group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Silent Student Detector</h3>
              <p className="text-sm text-muted leading-relaxed">
                Find the quiet dropouts. Identifies high-performing students who exhibit low campus integration, declining digital activity, and extreme social isolation vectors.
              </p>
            </div>
            <Link href="/dashboard/silent-detector" className="flex items-center gap-2 text-accent font-bold text-sm mt-8 group-hover:translate-x-1.5 transition-transform cursor-pointer">
              Audit Silent Risks
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full border-t border-white/5 bg-gradient-to-b from-[#050816]/10 to-[#0F172A]/10">
        <div className="text-center mb-16 space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest">Endorsed Impact</span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Institutional Testimonials</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glassmorphism p-8 rounded-xl border-white/5 space-y-4 text-left">
            <p className="text-slate-300 text-sm md:text-base italic leading-relaxed">
              &ldquo;With traditional ML models, we knew which students had a 70% risk of failing, but we did not know what to change. EduForesight allowed us to simulate how boosting scholarship by 25% versus providing transport buffers would decrease risk. It completely restructured our budgeting decisions.&rdquo;
            </p>
            <div className="border-t border-white/5 pt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-secondary text-sm">
                DR
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Dr. Reginald Vance</h4>
                <p className="text-xs text-muted">Director of Student Advisory, mechanical department</p>
              </div>
            </div>
          </div>

          <div className="glassmorphism p-8 rounded-xl border-white/5 space-y-4 text-left">
            <p className="text-slate-300 text-sm md:text-base italic leading-relaxed">
              &ldquo;The Silent Student Detector is the most innovative feature we have seen. It highlighted students with a 3.9 GPA who never missed assignments but had virtually zero library logs and club participation. We intervened before they withdrew due to isolation and burnout.&rdquo;
            </p>
            <div className="border-t border-white/5 pt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">
                AM
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Dr. Angela Martinez</h4>
                <p className="text-xs text-muted">Dean of Pedagogy & Retention Systems</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH IMPACT SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">Socio-Pedagogic Foundation</span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Rooted in Structural Research</h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Our causal models are built on research from Stanford and MIT that defines student dropout not as a sudden single-action event, but as a slow, multi-month pipeline of cumulative friction points across financial, logistic, and mental health channels.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
                <p className="text-sm text-slate-300">
                  <span className="font-bold text-white">Retention Theory Integration</span>: Based on Tinto's Student Integration Model.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                <p className="text-sm text-slate-300">
                  <span className="font-bold text-white">Causal Reasoning Layer</span>: Replaces black-box predictions with inspectable DAGs.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent mt-0.5" />
                <p className="text-sm text-slate-300">
                  <span className="font-bold text-white">Social Belonging Indicators</span>: Soft-metrics tracking for isolation detection.
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link href="/about" className="inline-flex items-center gap-2 text-primary font-bold text-sm cursor-pointer hover:underline">
                Explore Research Methodology
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="glassmorphism p-8 rounded-2xl border-white/5 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl pointer-events-none" />
            <h3 className="text-lg font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Reference Benchmarks
            </h3>
            
            <div className="space-y-4 text-xs">
              <div className="p-4 bg-[#050816]/60 border border-white/5 rounded-lg space-y-1">
                <span className="text-primary font-semibold uppercase text-[10px]">Tinto, V. (1975)</span>
                <h4 className="text-white font-bold">Dropout in Higher Education: A Theoretical Synthesis</h4>
                <p className="text-muted leading-relaxed">Establishes the link between social/academic integration and institutional persistence.</p>
              </div>
              <div className="p-4 bg-[#050816]/60 border border-white/5 rounded-lg space-y-1">
                <span className="text-secondary font-semibold uppercase text-[10px]">Pearl, J. (2009)</span>
                <h4 className="text-white font-bold">Causality: Models, Reasoning, and Inference</h4>
                <p className="text-muted leading-relaxed">Provides mathematical foundations for our counterfactual simulation sliders.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-12 px-6 md:px-12 border-t border-white/5 bg-[#050816]/80 text-muted text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary text-black font-extrabold flex items-center justify-center text-[10px]">
              EF
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white">EduForesight AI</span>
          </div>

          <div className="flex items-center gap-8 font-medium">
            <Link href="/about" className="hover:text-white transition-colors">Mission</Link>
            <Link href="/team" className="hover:text-white transition-colors">Team</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Console</Link>
          </div>

          <div>
            &copy; 2026 EduForesight AI. Built for Global Retention Leadership.
          </div>
        </div>
      </footer>

    </div>
  );
}
