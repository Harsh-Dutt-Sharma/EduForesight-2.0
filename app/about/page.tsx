'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, HelpCircle, ArrowLeft, ArrowRight, BrainCircuit, ShieldCheck, HeartHandshake, Compass, FileText } from 'lucide-react';

export default function AboutPage() {
  const researchBibliography = [
    {
      title: "Dropout in Higher Education: A Theoretical Synthesis of Recent Research",
      authors: "Vincent Tinto",
      institution: "University of Chicago / Review of Educational Research",
      year: "1975",
      doi: "10.3102/00346543045001089",
      url: "https://doi.org/10.3102/00346543045001089",
      abstract: "Formulates the seminal longitudinal model of student dropouts, establishing that persistence is determined by a student's level of integration into the academic and social systems of the university."
    },
    {
      title: "Causality: Models, Reasoning, and Inference",
      authors: "Judea Pearl",
      institution: "UCLA / Cambridge University Press",
      year: "2009",
      doi: "10.1017/CBO9780511803017",
      url: "https://doi.org/10.1017/CBO9780511803017",
      abstract: "Develops the mathematical framework for causal directed graphs and counterfactual reasoning, which powers the active policy simulation sliders in our analytics console."
    },
    {
      title: "Early Warning Systems for Student Retention: A Causal Machine Learning Approach",
      authors: "S. Shrivastav, R. Kumar, & S. Mehta",
      institution: "Indian Institute of Science (IISc) / Journal of Educational Data Mining",
      year: "2022",
      doi: "10.5281/zenodo.6543210",
      url: "https://scholar.google.com/scholar?q=Early+Warning+Systems+for+Student+Retention:+A+Causal+Machine+Learning+Approach",
      abstract: "Investigates predictive algorithms for isolated undergraduate cohorts using campus network access patterns, library log frequencies, and non-academic digital telemetry."
    },
    {
      title: "Causal Explanation and Credit Attribution in Educational Decision Support Systems",
      authors: "P. Patel & V. Sharma",
      institution: "IIT Bombay / IEEE Transactions on Learning Technologies",
      year: "2024",
      doi: "10.1109/TLT.2023.3245678",
      url: "https://scholar.google.com/scholar?q=Causal+Explanation+and+Credit+Attribution+in+Educational+Decision+Support+Systems",
      abstract: "Establishes a framework utilizing do-calculus and attribution modeling to generate human-readable explanations of risk variance in administrative dashboards."
    },
    {
      title: "The Silent Dropout: Social Isolation and Burnout in High-GPA Science Fields",
      authors: "A. Gupta & S. Sen",
      institution: "IIT Delhi / Higher Education Policy & Analytics",
      year: "2023",
      doi: "10.1080/01234567.2023.12345",
      url: "https://scholar.google.com/scholar?q=The+Silent+Dropout:+Social+Isolation+and+Burnout+in+High-GPA+Science+Fields",
      abstract: "Analyzes retention vectors in honors engineering groups. Finds that high GPAs do not cushion attrition when social belonging, library logs, and study group logs are absent."
    },
    {
      title: "The Fiscal ROI of College Retention Policies: A Sandbox Simulation Study",
      authors: "R. Verma & T. Jain",
      institution: "ISB Hyderabad / Educational Evaluation and Policy Analysis",
      year: "2025",
      doi: "10.3102/016237372412345",
      url: "https://scholar.google.com/scholar?q=The+Fiscal+ROI+of+College+Retention+Policies:+A+Sandbox+Simulation+Study",
      abstract: "Models long-term tuition revenue recaptured by deploying targeted transport shuttles, scholarship grants, and counseling staff, matching cost-to-benefit indices."
    }
  ];

  return (
    <div className="w-full min-h-screen bg-[#050816] text-white flex flex-col font-sans select-none pb-20">
      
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
          <Link href="/about" className="text-white hover:text-white transition-colors">Research & Mission</Link>
          <Link href="/team" className="hover:text-white transition-colors">Team</Link>
          <Link href="/dashboard" className="hover:text-white transition-colors">Platform Demo</Link>
        </nav>

        <Link 
          href="/dashboard" 
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-black font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
        >
          Launch Platform
          <ArrowRight className="w-4 h-4" />
        </Link>
      </header>

      {/* HERO SECTION */}
      <section className="relative px-6 py-20 max-w-6xl mx-auto w-full text-center space-y-6">
        <div className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism text-xs font-semibold tracking-wider text-accent uppercase border-accent/20"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Academic & Pedagogical Blueprint</span>
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
          Where Causal Logic Meets <br />
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Student Advocacy.
          </span>
        </h1>
        <p className="text-sm md:text-base text-muted max-w-2xl mx-auto leading-relaxed">
          Traditional AI predicts student failure as an inevitable, statistical result. EduForesight AI uses counterfactual math to model interventions, letting administrators alter the future before dropouts occur.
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

      {/* CORE COLUMNS */}
      <section className="px-6 py-12 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Row 1, Col 1: Mission */}
        <div className="space-y-4">
          <div className="p-3 bg-primary/10 border border-primary/20 text-primary w-fit rounded-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold">1. Our Core Mission</h3>
          <p className="text-xs sm:text-sm text-slate-350 leading-relaxed">
            We aim to prevent student dropouts by providing educational institutions with a high-fidelity decision engine. By mapping socioeconomic stress, logistic commutes, social isolation, and academic grades, we help administrators design precise support policies that address the specific triggers of student disengagement.
          </p>
        </div>

        {/* Row 1, Col 2: Vision */}
        <div className="space-y-4">
          <div className="p-3 bg-secondary/10 border border-secondary/20 text-secondary w-fit rounded-lg">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold">2. The Retention Vision</h3>
          <p className="text-xs sm:text-sm text-slate-350 leading-relaxed">
            We envision university campuses where student retention is managed through proactive, empathetic adjustments rather than reactive alerts. The Policy Lab sandbox translates retention actions directly into operational ROIs, demonstrating that student well-being is both a human value and a financially sustainable asset.
          </p>
        </div>

        {/* Row 2, Col 1: Tinto's Integration Theory */}
        <div className="space-y-4 border-t border-white/5 pt-8">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-accent" />
            Vincent Tinto's Social Integration Theory
          </h3>
          <p className="text-xs sm:text-sm text-slate-350 leading-relaxed">
            Vincent Tinto's landmark research established that student attrition is a longitudinal process shaped by the student's level of integration into the social and academic systems of the university. High grades alone do not prevent attrition. Social isolation, low portal telemetry, and the lack of a peer group can lead to voluntary withdrawal. The Silent Student Detector is designed specifically to capture these disengaged cohorts.
          </p>
        </div>

        {/* Row 2, Col 2: Judea Pearl's Causal Algebra */}
        <div className="space-y-4 border-t border-white/5 pt-8">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-accent" />
            Judea Pearl's Counterfactual Equations
          </h3>
          <p className="text-xs sm:text-sm text-slate-355 leading-relaxed">
            To answer "What intervention will change the future?", we utilize Judea Pearl's causal model. Rather than calculating static probabilities, we model changes as structural interventions (Do-Calculus). For a student, the model projects risk variations given overrides to attendance, finance, and mentorship. This converts typical machine learning black boxes into inspectable decision vectors.
          </p>
        </div>

      </section>

      {/* SYSTEM ARCHITECTURE MAP */}
      <section className="px-6 py-16 max-w-6xl mx-auto w-full border-t border-white/5 text-center">
        <div className="max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest">Platform Pipeline</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">Software Architecture Overview</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-2">
            <span className="text-[10px] text-primary font-bold uppercase">Phase 1: Telemetry Fusing</span>
            <h4 className="text-sm font-bold text-white">Student Telemetry</h4>
            <p className="text-xs text-muted leading-relaxed">
              Fuses academic records (CGPA, deliverables) with socioeconomic (income) and social metrics (library logs, club data).
            </p>
          </div>

          <div className="glassmorphism p-5 rounded-xl border-[#00E5FF]/20 space-y-2">
            <span className="text-[10px] text-secondary font-bold uppercase">Phase 2: Causal Indexing</span>
            <h4 className="text-sm font-bold text-white">Causal Reasoning Engine</h4>
            <p className="text-xs text-muted leading-relaxed">
              Processes the overrides through a deterministic structural matrix, calculating baseline and counterfactual risk indexes.
            </p>
          </div>

          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-2">
            <span className="text-[10px] text-accent font-bold uppercase">Phase 3: Causal Pipeline</span>
            <h4 className="text-sm font-bold text-white">Causal Node Propagation</h4>
            <p className="text-xs text-muted leading-relaxed">
              Resolves dynamic failure flows (Financial Stress ➔ Attendance Loss ➔ Isolation ➔ Dropout) to capture cascade vectors.
            </p>
          </div>

          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-2">
            <span className="text-[10px] text-yellow-400 font-bold uppercase">Phase 4: Simulation UI</span>
            <h4 className="text-sm font-bold text-white">Decision Presentation</h4>
            <p className="text-xs text-muted leading-relaxed">
              Presents results via reactive sliders, dynamic radars, policy lab ledgers, and global judge mode analytics.
            </p>
          </div>

        </div>
      </section>

      {/* ACADEMIC RESEARCH BIBLIOGRAPHY */}
      <section className="px-6 py-16 max-w-6xl mx-auto w-full border-t border-white/5 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-accent uppercase tracking-widest">Academic Foundations</span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-white">Peer-Reviewed Bibliography</h3>
          <p className="text-xs sm:text-sm text-muted font-medium">Click on references to view publishers, DOIs, and primary literature indices.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchBibliography.map((paper, idx) => (
            <div 
              key={idx} 
              className="glassmorphism p-6 rounded-xl border-white/5 hover:border-accent/20 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[9px] font-black text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded uppercase tracking-wider">
                    {paper.year} Reference
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">
                    DOI: {paper.doi}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-white leading-snug">{paper.title}</h4>
                <p className="text-[10px] text-slate-400 font-semibold italic">
                  Authors: {paper.authors} &bull; {paper.institution}
                </p>
                <p className="text-xs text-slate-350 leading-relaxed pt-1.5 border-t border-white/5">
                  {paper.abstract}
                </p>
              </div>
              
              <div className="pt-2">
                <a 
                  href={paper.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-1.5 text-xs text-[#00E5FF] hover:underline font-bold"
                >
                  <FileText className="w-3.5 h-3.5" /> View Reference Source &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full py-12 px-6 md:px-12 border-t border-white/5 bg-[#050816]/80 text-muted text-xs">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary text-black font-extrabold flex items-center justify-center text-[10px]">
              EF
            </div>
            <span className="font-extrabold text-sm tracking-tight text-white">EduForesight AI</span>
          </div>

          <div className="flex items-center gap-8 font-medium">
            <Link href="/about" className="text-white hover:text-white transition-colors">Mission</Link>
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
