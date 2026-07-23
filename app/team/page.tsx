'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, HelpCircle, ArrowLeft, ArrowRight, Mail } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  gradient: string;
  github: string;
  linkedin: string;
}

export default function TeamPage() {
  const team: TeamMember[] = [
    {
      name: "Dr. Ethan Carter",
      role: "Founder & AI Research Director",
      bio: "Former Stanford AI Lab Fellow specializing in causal inference models and educational demographics tracking. Designed the core counterfactual logic engines.",
      initials: "EC",
      gradient: "from-primary via-secondary to-accent",
      github: "https://github.com",
      linkedin: "https://linkedin.com"
    },
    {
      name: "Gabriela Vance",
      role: "Co-Founder & Lead UI/UX Architect",
      bio: "Obsessed with building glassmorphic consoles and high-fidelity dashboards. Built the visual systems for Apple and Stripe's design systems.",
      initials: "GV",
      gradient: "from-secondary to-accent",
      github: "https://github.com",
      linkedin: "https://linkedin.com"
    },
    {
      name: "Marcus Thorne",
      role: "CTO & Causal Inference Lead",
      bio: "Systems architect specializing in real-time cohort calculations and telemetry databases. Built distributed backends for large-scale SaaS startups.",
      initials: "MT",
      gradient: "from-accent to-primary",
      github: "https://github.com",
      linkedin: "https://linkedin.com"
    },
    {
      name: "Sarah Jenkins",
      role: "Head of Student Success Strategy",
      bio: "Advisory director with 12+ years in academic administration. Adapts Tinto's models to modern institutional retention protocols.",
      initials: "SJ",
      gradient: "from-primary to-secondary",
      github: "https://github.com",
      linkedin: "https://linkedin.com"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#050816] text-white flex flex-col font-sans select-none">
      
      {/* HEADER NAVBAR */}
      <header className="w-full py-5 px-6 md:px-12 flex justify-between items-center border-b border-white/5 backdrop-blur-md sticky top-0 z-40 bg-[#050816]/75">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent via-secondary to-primary flex items-center justify-center font-bold text-black text-sm shadow-lg">
            EF
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">
            EduForesight <span className="text-primary font-medium text-sm">AI</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <Link href="/about" className="hover:text-white transition-colors">Research & Mission</Link>
          <Link href="/team" className="text-white hover:text-white transition-colors">Team</Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">Platform Demo</Link>
        </nav>

        <Link 
          href="/dashboard" 
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-black font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 animate-pulse-slow"
        >
          Launch Platform
          <ArrowRight className="w-4 h-4" />
        </Link>
      </header>

      {/* HERO SECTION */}
      <section className="relative px-6 py-20 max-w-6xl mx-auto w-full text-center space-y-6">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism text-xs font-semibold tracking-wider text-secondary uppercase border-secondary/20"
        >
          <Users className="w-3.5 h-3.5" />
          <span>Founders & Research Group</span>
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
          The Minds Behind the <br />
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Decision Sandbox.
          </span>
        </h1>
        <p className="text-sm md:text-base text-muted max-w-2xl mx-auto leading-relaxed">
          We are a team of AI researchers, UI designers, and student advisers combining causal statistics with intuitive visualizations to save student potential.
        </p>

        <div className="pt-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-white/20 transition-all font-medium text-xs uppercase"
          >
            <ArrowLeft className="w-4 h-4 text-primary" /> Back to Console
          </Link>
        </div>
      </section>

      {/* TEAM CARDS GRID */}
      <section className="px-6 py-12 max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
            className="glassmorphism p-6 rounded-2xl border-white/5 flex flex-col justify-between items-center text-center relative overflow-hidden group hover:border-primary/20 transition-all duration-300 min-h-[360px]"
          >
            {/* Hover card glow */}
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-tr ${member.gradient} opacity-5 rounded-full blur-xl pointer-events-none group-hover:opacity-15 transition-opacity duration-300`} />

            <div className="space-y-4 w-full flex flex-col items-center">
              {/* Photo Placeholder vector */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${member.gradient} flex items-center justify-center font-black text-black text-2xl shadow-xl`}>
                {member.initials}
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-white tracking-wide">{member.name}</h3>
                <span className="text-[10px] text-primary uppercase font-bold tracking-wider block">
                  {member.role}
                </span>
              </div>

              <p className="text-xs text-muted leading-relaxed max-w-[220px]">
                {member.bio}
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 pt-6 border-t border-white/5 w-full justify-center">
              <a 
                href={member.github} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.167 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
              <a 
                href={member.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a 
                href="mailto:team@eduforesight.edu" 
                className="p-2 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors border border-white/5"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        ))}
      </section>

      {/* FOOTER */}
      <footer className="w-full py-12 px-6 md:px-12 border-t border-white/5 bg-[#050816]/80 text-muted text-xs mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary text-black font-extrabold flex items-center justify-center text-[10px]">
              EF
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white">EduForesight AI</span>
          </div>

          <div className="flex items-center gap-8 font-medium">
            <Link href="/about" className="hover:text-white transition-colors">Mission</Link>
            <Link href="/team" className="text-white hover:text-white transition-colors">Team</Link>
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
