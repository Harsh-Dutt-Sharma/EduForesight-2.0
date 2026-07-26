'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { mockStudents, Student } from '../../../data/mock-students';
import JudgeBadge from '../../../components/judge-badge';
import Link from 'next/link';
import { 
  Play, 
  Pause, 
  Sparkles, 
  GraduationCap, 
  DollarSign, 
  Award, 
  CheckCircle2, 
  AlertTriangle, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Search,
  Smile,
  Frown,
  Activity,
  Zap,
  Info,
  Clock,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

// ==========================================
// AUDIO SYNTHESIZER ENGINE (Web Audio API)
// ==========================================
class SoundEngine {
  private ctx: AudioContext | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private soundEnabled: boolean = true;

  constructor() {}

  setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    if (!enabled && this.droneGain) {
      this.droneGain.gain.setTargetAtTime(0, this.ctx?.currentTime || 0, 0.1);
    } else if (enabled && this.droneGain) {
      this.droneGain.gain.setTargetAtTime(0.03, this.ctx?.currentTime || 0, 0.5);
    }
  }

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.startDrone();
    } catch (e) {
      console.error("Web Audio initialization failed", e);
    }
  }

  private startDrone() {
    if (!this.ctx) return;
    try {
      this.droneOsc = this.ctx.createOscillator();
      this.droneGain = this.ctx.createGain();
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, this.ctx.currentTime);
      
      this.droneOsc.type = 'sawtooth';
      this.droneOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note
      
      // LFO for organic hum modulation
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.4, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(1.2, this.ctx.currentTime);
      
      lfo.connect(lfoGain);
      lfoGain.connect(this.droneOsc.frequency);
      
      this.droneOsc.connect(filter);
      filter.connect(this.droneGain);
      this.droneGain.connect(this.ctx.destination);
      
      this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime);
      if (this.soundEnabled) {
        this.droneGain.gain.linearRampToValueAtTime(0.03, this.ctx.currentTime + 2.0);
      }
      
      this.droneOsc.start();
      lfo.start();
    } catch (e) {
      console.error("Failed to start ambient drone", e);
    }
  }

  stopDrone() {
    if (this.droneGain && this.ctx) {
      this.droneGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    }
  }

  playTick() {
    if (!this.soundEnabled) return;
    this.init();
    const ctx = this.ctx;
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1500, ctx.currentTime);
    
    gain.gain.setValueAtTime(0.012, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  }

  playRewind() {
    if (!this.soundEnabled) return;
    this.init();
    const ctx = this.ctx;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 1.8);

    filter.type = 'peaking';
    filter.Q.setValueAtTime(12, ctx.currentTime);
    filter.frequency.setValueAtTime(80, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2500, ctx.currentTime + 1.8);

    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.85);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 1.9);
  }

  playIntervention() {
    if (!this.soundEnabled) return;
    this.init();
    const ctx = this.ctx;
    if (!ctx) return;

    // G minor 9th synth chord
    const freqs = [196.00, 246.94, 293.66, 349.23, 440.00]; // G3, B3, D4, F4, A4
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, ctx.currentTime + i * 0.07);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + i * 0.07 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2 + i * 0.07);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.5 + i * 0.07);
    });
  }

  playGraduation() {
    if (!this.soundEnabled) return;
    this.init();
    const ctx = this.ctx;
    if (!ctx) return;

    // Celestial Major Pentatonic cascade
    const notes = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // C5, D5, E5, G5, A5, C6
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, ctx.currentTime + i * 0.1);

      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + i * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8 + i * 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 2.5 + i * 0.1);
    });
  }
}

// ==========================================
// SCENE DETAILS INTERFACES
// ==========================================
interface SceneDetail {
  title: string;
  narration: string;
  prob: number; // Risk percentage
  emotion: 'smile' | 'meh' | 'frown' | 'grad';
  label: string; // Brief visual summary
}

interface StudentStoryline {
  name: string;
  dept: string;
  withoutAI: SceneDetail[];
  withAI: SceneDetail[];
  beforeMetrics: { dropout: number; grad: number; cost: string };
  afterMetrics: { dropout: number; grad: number; roi: string };
  aiLogs: string[][]; // Array of logs per step
}

// Flagship accounts customized rich narratives
const flagshipStorylines: Record<string, StudentStoryline> = {
  "STU-202": {
    name: "Rahul Verma",
    dept: "Computer Science",
    withoutAI: [
      { title: "Starting Strong", narration: "Academic trajectory stable. Student expresses confidence.", prob: 8, emotion: "smile", label: "Stable CGPA" },
      { title: "Financial Friction", narration: "Family financial distress reported. Student looking for off-campus work.", prob: 25, emotion: "smile", label: "Financial Load" },
      { title: "Commute Strain", narration: "Long commutes and part-time job force student to miss early lectures.", prob: 45, emotion: "meh", label: "Attendance Drops" },
      { title: "Academic Slip", narration: "CGPA falls below 2.0. High stress triggers isolation.", prob: 68, emotion: "frown", label: "GPA Alert" },
      { title: "Decoupling", narration: "Assignments go unsubmitted. Total disconnection from peer groups.", prob: 82, emotion: "frown", label: "Silent Separation" },
      { title: "Dropout Event", narration: "Student officially withdraws from the computer science program.", prob: 98, emotion: "frown", label: "Program Exit" }
    ],
    withAI: [
      { title: "Starting Strong", narration: "Academic trajectory stable. Student expresses confidence.", prob: 8, emotion: "smile", label: "Stable CGPA" },
      { title: "Financial Aid", narration: "AI flags financial distress. Emergency stipend grant approved.", prob: 12, emotion: "smile", label: "Grant Triggered" },
      { title: "Commute Mitigation", narration: "AI recommends transit subsidy and online lecture options.", prob: 10, emotion: "smile", label: "Transit Subsidy" },
      { title: "Peer Tutoring", narration: "AI matches student with a senior CS peer tutor for core courses.", prob: 8, emotion: "smile", label: "Peer Mentorship" },
      { title: "Course Recovery", narration: "CGPA rebounds to 2.85. Student attends all major coding labs.", prob: 6, emotion: "smile", label: "GPA Rebound" },
      { title: "Graduation Secured", narration: "Student completes capstone project and secures degree.", prob: 3, emotion: "grad", label: "B.Tech Graduate" }
    ],
    beforeMetrics: { dropout: 98, grad: 2, cost: "$28,500 Loss" },
    afterMetrics: { dropout: 12, grad: 88, roi: "$18,400 Saved" },
    aiLogs: [
      ["Registering telemetry data...", "Normal engagement profile mapped."],
      ["WARNING: Family income below index threshold.", "Analyzing dropout risk factors...", "Probability: +17%."],
      ["CRITICAL: Commute distance exceeding 20km.", "Formulating emergency transit voucher request."],
      ["Triggering peer mentorship match...", "Contacting Department head for tutoring support."],
      ["Running counterfactual prediction...", "Simulated recovery likelihood: 92%."],
      ["Success registry logged.", "Rahul Verma predicted to graduate in Sem 8."]
    ]
  },
  "STU-204": {
    name: "Ananya Gupta",
    dept: "Business Administration",
    withoutAI: [
      { title: "Aspirations", narration: "Enthusiastic engagement. Student attends leadership seminar.", prob: 5, emotion: "smile", label: "Dean's List Aspirant" },
      { title: "First-Gen Friction", narration: "Struggles with college navigation. Expresses feelings of not belonging.", prob: 20, emotion: "smile", label: "Navigation Stress" },
      { title: "Study Strain", narration: "Working late nights. Weekly study hours drop below 5 hours.", prob: 40, emotion: "meh", label: "Study hours collapse" },
      { title: "Academic Distress", narration: "Fails Midterm Accounting exam. Severe anxiety limits class participation.", prob: 62, emotion: "frown", label: "Academic probation" },
      { title: "Total Isolation", narration: "Library visits drop to zero. Student stops responding to advisor emails.", prob: 78, emotion: "frown", label: "Advisor alert" },
      { title: "Withdrawn Future", narration: "Student packs belongings and exits campus permanently.", prob: 95, emotion: "frown", label: "Official withdrawal" }
    ],
    withAI: [
      { title: "Aspirations", narration: "Enthusiastic engagement. Student attends leadership seminar.", prob: 5, emotion: "smile", label: "Dean's List Aspirant" },
      { title: "Advisor Mapping", narration: "AI alerts advisor. Personalized academic mapping session scheduled.", prob: 10, emotion: "smile", label: "Advisor mapping" },
      { title: "Mental Health Support", narration: "Counseling sessions matched to address exam anxiety.", prob: 8, emotion: "smile", label: "Anxiety support" },
      { title: "Accounting Clinic", narration: "Student enters cohort review group. GPA recovers.", prob: 6, emotion: "smile", label: "Cohort recovery" },
      { title: "Social Anchor", narration: "Joins Business Association leadership team. Reconnected.", prob: 4, emotion: "smile", label: "Leadership anchor" },
      { title: "Degree Conferred", narration: "Graduates with honors in Business Administration.", prob: 2, emotion: "grad", label: "BBA Graduate" }
    ],
    beforeMetrics: { dropout: 95, grad: 5, cost: "$22,000 Loss" },
    afterMetrics: { dropout: 8, grad: 92, roi: "$14,000 Saved" },
    aiLogs: [
      ["Enrolling student trajectory...", "System status: Optimistic."],
      ["Advisor alert generated: First-generation student support needed.", "Mailing counselor."],
      ["Anxiety pattern recognized.", "Mental health scoring triggers supportive outreach."],
      ["Matching Accounting course parameters...", "Enrolling in group study clinic."],
      ["Simulating graduation parameters...", "Retention index positive."],
      ["Final verification complete.", "Ananya Gupta secure. Output: Success."]
    ]
  }
};

// Default logic generator for other students
const getStoryline = (student: Student): StudentStoryline => {
  if (flagshipStorylines[student.id]) {
    return flagshipStorylines[student.id];
  }
  
  const baseRisk = student.baseRiskScore;
  return {
    name: student.name,
    dept: student.department,
    withoutAI: [
      { title: "First Semester", narration: "Initial entry and setup. Student attends core classes.", prob: Math.max(5, Math.round(baseRisk * 0.1)), emotion: "smile", label: "Enrollment" },
      { title: "Emergent Strain", narration: "Minor attendance flags observed. Minor assignments missed.", prob: Math.max(12, Math.round(baseRisk * 0.25)), emotion: "smile", label: "Flags raised" },
      { title: "Academic Slip", narration: "Term grade averages drop. Student feels overwhelmed.", prob: Math.max(28, Math.round(baseRisk * 0.5)), emotion: "meh", label: "Grade Drop" },
      { title: "Mental Distress", narration: "High stress recorded. Library visits plummet.", prob: Math.max(50, Math.round(baseRisk * 0.7)), emotion: "frown", label: "Stress Alert" },
      { title: "High Alert", narration: "Absences accumulate. Severe risk of academic probation.", prob: Math.max(72, Math.round(baseRisk * 0.85)), emotion: "frown", label: "Absences" },
      { title: "dropout Status", narration: "Outcome results in withdrawal from college.", prob: baseRisk, emotion: "frown", label: "Drop out" }
    ],
    withAI: [
      { title: "First Semester", narration: "Initial entry and setup. Student attends core classes.", prob: Math.max(5, Math.round(baseRisk * 0.1)), emotion: "smile", label: "Enrollment" },
      { title: "AI Intercept", narration: "Causal models flag risks early. Peer mentors assigned.", prob: Math.max(4, Math.round(baseRisk * 0.08)), emotion: "smile", label: "AI Alert" },
      { title: "Guided Study", narration: "Academic support services activated. Grades stabilize.", prob: Math.max(3, Math.round(baseRisk * 0.06)), emotion: "smile", label: "Grades recovered" },
      { title: "Wellness Check", narration: "Student wellness support scheduled. Stress levels decrease.", prob: Math.max(2, Math.round(baseRisk * 0.04)), emotion: "smile", label: "Wellness counseling" },
      { title: "Social Integration", narration: "Student joins campus clubs. Strong social anchors built.", prob: Math.max(1, Math.round(baseRisk * 0.02)), emotion: "smile", label: "Campus group" },
      { title: "Graduation secured", narration: "Completes degree requirements on schedule.", prob: 1, emotion: "grad", label: "Graduation" }
    ],
    beforeMetrics: { dropout: baseRisk, grad: 100 - baseRisk, cost: `$${Math.round(baseRisk * 220)} Loss` },
    afterMetrics: { dropout: Math.max(5, Math.round(baseRisk * 0.12)), grad: 100 - Math.max(5, Math.round(baseRisk * 0.12)), roi: `$${Math.round(baseRisk * 180)} Saved` },
    aiLogs: [
      ["Registering telemetry data...", "Initial risk level evaluated."],
      ["Early intervention algorithms running...", "Causal link found: study hours vs attendance."],
      ["Formulating personalized action plan...", "Matching tutor database."],
      ["Wellness advisor notification queued.", "Academic recovery simulated: +85%."],
      ["Social integration variables positive.", "Retention likelihood near peak."],
      ["Final node verified. Student predicted to graduate."]
    ]
  };
};

// ==========================================
// 3D DOUBLE-HELIX INTERACTIVE CANVAS
// ==========================================
interface QuantumTimelineCanvasProps {
  step: number;
  isPlaying: boolean;
  isRewinding: boolean;
  isIntervention: boolean;
  activeStoryline: StudentStoryline;
  soundEnabled: boolean;
  synthRef: React.MutableRefObject<SoundEngine | null>;
  onSelectStep: (s: number) => void;
  speed: number;
}

const QuantumTimelineCanvas = ({
  step,
  isPlaying,
  isRewinding,
  isIntervention,
  activeStoryline,
  soundEnabled,
  synthRef,
  onSelectStep,
  speed
}: QuantumTimelineCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Interactive 3D angle states (using refs for direct canvas loop access)
  const angleYRef = useRef<number>(-0.4);
  const angleXRef = useRef<number>(0.15);
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hoveredNodeRef = useRef<{ helix: 'original' | 'withAI'; index: number } | null>(null);
  
  // Particles pool
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    color: string;
    life: number;
    maxLife: number;
    size: number;
    alpha: number;
    type: 'decay' | 'flow' | 'shield' | 'grad';
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;
    
    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = canvas.parentElement?.clientHeight || 450;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Dynamic node coordinates in 3D (X: time, Y: sine wave, Z: cosine wave)
    const computeNodeCoords = (index: number, isAI: boolean) => {
      const t = index / 5; // 0 to 1
      const radiusX = canvas.width * 0.6;
      const radiusY = canvas.height * 0.16;
      const radiusZ = canvas.height * 0.16;
      
      const x = (t - 0.5) * radiusX;
      
      // Twists 1.25 times across the screen
      const twistFreq = Math.PI * 2.2;
      const phase = isAI ? Math.PI : 0;
      
      const y = Math.sin(t * twistFreq + phase) * radiusY;
      const z = Math.cos(t * twistFreq + phase) * radiusZ;
      
      return { x, y, z };
    };

    // Projection calculation
    const project = (x: number, y: number, z: number) => {
      const cosY = Math.cos(angleYRef.current);
      const sinY = Math.sin(angleYRef.current);
      const cosX = Math.cos(angleXRef.current);
      const sinX = Math.sin(angleXRef.current);
      
      // Rotate around Y-axis
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      
      // Rotate around X-axis
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const depth = 450;
      const scale = depth / (depth + z2);
      
      const screenX = centerX + x1 * scale;
      const screenY = centerY + y2 * scale;
      
      return { screenX, screenY, depthScale: scale, zDepth: z2 };
    };

    // Render loop
    const animate = () => {
      // Background gradient
      ctx.fillStyle = '#030510';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid overlay in 3D perspective
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.025)';
      ctx.lineWidth = 1;
      const gridCount = 20;
      for (let i = 0; i <= gridCount; i++) {
        const gridT = i / gridCount;
        const gridX = (gridT - 0.5) * canvas.width * 1.2;
        
        const pStart = project(gridX, canvas.height * 0.35, -200);
        const pEnd = project(gridX, canvas.height * 0.35, 200);
        
        ctx.beginPath();
        ctx.moveTo(pStart.screenX, pStart.screenY);
        ctx.lineTo(pEnd.screenX, pEnd.screenY);
        ctx.stroke();
      }

      // Natural rotation updates if not dragging
      if (!isDraggingRef.current) {
        if (isRewinding) {
          angleYRef.current -= 0.035;
        } else if (isPlaying) {
          angleYRef.current += 0.002 * speed;
        } else {
          angleYRef.current += 0.0004;
        }
      }

      // Generate nodes coordinates
      const originalNodes3D = Array.from({ length: 6 }, (_, i) => computeNodeCoords(i, false));
      const withAINodes3D = Array.from({ length: 6 }, (_, i) => computeNodeCoords(i, true));

      const originalNodesProj = originalNodes3D.map(n => project(n.x, n.y, n.z));
      const withAINodesProj = withAINodes3D.map(n => project(n.x, n.y, n.z));

      // Draw Splines between nodes
      const drawSplineCurve = (nodes3D: typeof originalNodes3D, colors: string[], isActivePath: boolean, currentStep: number) => {
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        
        // Dynamic segments
        const pointsCount = 120;
        for (let i = 0; i < pointsCount - 1; i++) {
          const t1 = i / pointsCount;
          const t2 = (i + 1) / pointsCount;
          
          // Interpolate index
          const nodeIndex1 = t1 * 5;
          const nodeIndex2 = t2 * 5;
          
          const indexFloor1 = Math.floor(nodeIndex1);
          const indexCeil1 = Math.min(5, indexFloor1 + 1);
          const weight1 = nodeIndex1 - indexFloor1;
          
          const indexFloor2 = Math.floor(nodeIndex2);
          const indexCeil2 = Math.min(5, indexFloor2 + 1);
          const weight2 = nodeIndex2 - indexFloor2;
          
          const n1A = nodes3D[indexFloor1];
          const n1B = nodes3D[indexCeil1];
          
          const n2A = nodes3D[indexFloor2];
          const n2B = nodes3D[indexCeil2];
          
          const x1 = n1A.x + (n1B.x - n1A.x) * weight1;
          const y1 = n1A.y + (n1B.y - n1A.y) * weight1;
          const z1 = n1A.z + (n1B.z - n1A.z) * weight1;
          
          const x2 = n2A.x + (n2B.x - n2A.x) * weight2;
          const y2 = n2A.y + (n2B.y - n2A.y) * weight2;
          const z2 = n2A.z + (n2B.z - n2A.z) * weight2;
          
          const p1 = project(x1, y1, z1);
          const p2 = project(x2, y2, z2);
          
          // Determine color based on active progression
          const activeThreshold = (currentStep - 1) / 5;
          const isPassed = t1 <= activeThreshold;
          
          let gradientColor = colors[0];
          if (colors.length > 1) {
            // Original trajectory gradient (blue to red transition)
            const idx = Math.min(colors.length - 1, Math.floor(t1 * colors.length));
            gradientColor = colors[idx];
          }
          
          ctx.strokeStyle = isPassed 
            ? gradientColor 
            : `rgba(255, 255, 255, 0.08)`;
            
          ctx.beginPath();
          ctx.moveTo(p1.screenX, p1.screenY);
          ctx.lineTo(p2.screenX, p2.screenY);
          ctx.stroke();
          
          // Flowing spark animations along active path
          if (isPassed && isPlaying && Math.random() < 0.007 && !isRewinding) {
            particlesRef.current.push({
              x: x1,
              y: y1,
              z: z1,
              vx: (Math.random() - 0.5) * 1.5,
              vy: (Math.random() - 0.5) * 1.5,
              vz: (Math.random() - 0.5) * 1.5,
              color: gradientColor,
              life: 0,
              maxLife: 40 + Math.random() * 30,
              size: Math.random() * 1.8 + 0.8,
              alpha: 0.8,
              type: 'flow'
            });
          }
        }
      };

      // 1. Draw original path (Red/Purple)
      const originalColors = ['#00E5FF', '#A855F7', '#EC4899', '#EF4444', '#B91C1C'];
      drawSplineCurve(originalNodes3D, originalColors, !isIntervention, isIntervention ? 6 : step);

      // 2. Draw with-AI path (Emerald/Cyan) - Only if in intervention or rewound stages
      if (isIntervention || isRewinding) {
        const aiColors = ['#00E5FF', '#10B981', '#A3FF12'];
        drawSplineCurve(withAINodes3D, aiColors, true, step);
      }

      // Draw Connection lines (rungs) between both strands (Double Helix structure)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 6; i++) {
        const p1 = originalNodesProj[i];
        const p2 = withAINodesProj[i];
        
        const isPastStep = i + 1 <= step;
        
        if (isRewinding) {
          ctx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
        } else if (isIntervention && isPastStep) {
          ctx.strokeStyle = 'rgba(163, 255, 18, 0.15)';
        } else if (isPastStep) {
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.08)';
        } else {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        }
        
        ctx.beginPath();
        ctx.moveTo(p1.screenX, p1.screenY);
        ctx.lineTo(p2.screenX, p2.screenY);
        ctx.stroke();
      }

      // Particles emission controls
      if (isPlaying && !isRewinding) {
        const activeNode3D = isIntervention ? withAINodes3D[step - 1] : originalNodes3D[step - 1];
        
        // Spawn decay particles under critical risk
        if (!isIntervention && step >= 4) {
          const spawnCount = step === 6 ? 4 : 1;
          for (let k = 0; k < spawnCount; k++) {
            particlesRef.current.push({
              x: activeNode3D.x + (Math.random() - 0.5) * 8,
              y: activeNode3D.y,
              z: activeNode3D.z + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 2,
              vy: Math.random() * 2 + 1, // falls downward
              vz: (Math.random() - 0.5) * 2,
              color: '#EF4444',
              life: 0,
              maxLife: 60 + Math.random() * 40,
              size: Math.random() * 2.5 + 1.2,
              alpha: 0.9,
              type: 'decay'
            });
          }
        }
        
        // Spawn graduation sparks at ending climax
        if (isIntervention && step === 6) {
          for (let k = 0; k < 6; k++) {
            particlesRef.current.push({
              x: activeNode3D.x,
              y: activeNode3D.y,
              z: activeNode3D.z,
              vx: (Math.random() - 0.5) * 8,
              vy: (Math.random() - 0.5) * 8 - 4, // explodes upward
              vz: (Math.random() - 0.5) * 8,
              color: Math.random() > 0.5 ? '#A3FF12' : '#FBBF24',
              life: 0,
              maxLife: 80 + Math.random() * 50,
              size: Math.random() * 3 + 1.5,
              alpha: 1.0,
              type: 'grad'
            });
          }
        }
      }

      // Update & Draw Particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        
        if (p.life >= p.maxLife || p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        // Apply physical dynamics
        if (p.type === 'decay') {
          p.vy += 0.045; // gravity pull
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
          p.alpha = 1 - (p.life / p.maxLife);
        } else if (p.type === 'grad') {
          p.vx *= 0.97;
          p.vy *= 0.97;
          p.vz *= 0.97;
          p.vy += 0.02; // soft gravity
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
          p.alpha = 1 - (p.life / p.maxLife);
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
          p.alpha = 0.8 * (1 - (p.life / p.maxLife));
        }

        // Project particles to 2D
        const pProj = project(p.x, p.y, p.z);
        if (pProj.screenX > 0 && pProj.screenX < canvas.width && pProj.screenY > 0 && pProj.screenY < canvas.height) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          
          ctx.beginPath();
          ctx.arc(pProj.screenX, pProj.screenY, p.size * pProj.depthScale, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.globalAlpha = 1.0;
        }
      }

      // Draw interactive Node Points
      const drawNodes = (nodesProj: typeof originalNodesProj, isAI: boolean) => {
        nodesProj.forEach((n, idx) => {
          const sIndex = idx + 1;
          const isActive = step === sIndex;
          const isPassed = step > sIndex;
          
          // Node depth-based sizing
          const baseSize = isActive ? 9 : 6.5;
          const nodeRadius = baseSize * n.depthScale;
          
          // Color choice
          let color = '#475569'; // default unreached
          if (isRewinding) {
            color = 'rgba(0, 229, 255, 0.4)';
          } else if (isAI) {
            if (isActive) color = '#A3FF12';
            else if (isPassed) color = '#10B981';
            else color = '#115E59';
          } else {
            // Original decay helix color
            if (isActive) color = step >= 4 ? '#EF4444' : '#00E5FF';
            else if (isPassed) {
              const oColors = ['#00E5FF', '#A855F7', '#EC4899', '#EF4444', '#B91C1C'];
              color = oColors[idx] || '#B91C1C';
            }
          }

          // Determine if hovered
          const isHovered = hoveredNodeRef.current && 
                            hoveredNodeRef.current.helix === (isAI ? 'withAI' : 'original') && 
                            hoveredNodeRef.current.index === idx;

          // Outer glowing rings for hovered or active nodes
          if (isActive || isHovered) {
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(n.screenX, n.screenY, nodeRadius * (isHovered ? 2.4 : 1.8 + Math.sin(Date.now() * 0.007) * 0.3), 0, Math.PI * 2);
            ctx.stroke();
            
            // Neon shadow drop
            ctx.fillStyle = color;
            ctx.globalAlpha = 0.2;
            ctx.beginPath();
            ctx.arc(n.screenX, n.screenY, nodeRadius * 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1.0;
          }

          // Node body
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(n.screenX, n.screenY, nodeRadius, 0, Math.PI * 2);
          ctx.fill();
          
          // White core
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(n.screenX, n.screenY, nodeRadius * 0.4, 0, Math.PI * 2);
          ctx.fill();

          // Float semester indicators (S1, S2...) above node
          ctx.fillStyle = isHovered ? '#FFFFFF' : 'rgba(255, 255, 255, 0.45)';
          ctx.font = 'bold 9px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`S${sIndex}`, n.screenX, n.screenY - nodeRadius - 6);
        });
      };

      // Draw original nodes
      drawNodes(originalNodesProj, false);

      // Draw with-AI nodes
      if (isIntervention || isRewinding) {
        drawNodes(withAINodesProj, true);
      }

      // Draw Toroidal Intervention Shields (Resonance field rings)
      if (isIntervention && !isRewinding) {
        // Active intervention steps have custom forcefields
        const activeNode = withAINodesProj[step - 1];
        const pulseRadius = 25 * activeNode.depthScale * (1 + Math.sin(Date.now() * 0.008) * 0.15);
        
        ctx.strokeStyle = 'rgba(163, 255, 18, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(activeNode.screenX, activeNode.screenY, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(163, 255, 18, 0.15)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(activeNode.screenX, activeNode.screenY, pulseRadius * 1.3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Render original timeline catastrophic event (collapsing core / black hole)
      if (!isIntervention && step === 6 && !isRewinding) {
        const finalNode = originalNodesProj[5];
        const angleRot = (Date.now() * 0.005) % (Math.PI * 2);
        const ringRadius = 35 * finalNode.depthScale;
        
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.save();
        ctx.translate(finalNode.screenX, finalNode.screenY);
        ctx.rotate(angleRot);
        
        // Collapsing orbital ellipse
        ctx.beginPath();
        ctx.ellipse(0, 0, ringRadius, ringRadius * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.rotate(-angleRot * 2);
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
        ctx.beginPath();
        ctx.ellipse(0, 0, ringRadius * 0.7, ringRadius * 0.2, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Chronotonal Distortion grid overlay when rewinding
      if (isRewinding) {
        ctx.fillStyle = 'rgba(0, 229, 255, 0.015)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Random glitch scanlines
        if (Math.random() < 0.3) {
          ctx.strokeStyle = 'rgba(0, 229, 255, 0.12)';
          ctx.lineWidth = Math.random() * 2 + 0.5;
          const yLoc = Math.random() * canvas.height;
          ctx.beginPath();
          ctx.moveTo(0, yLoc);
          ctx.lineTo(canvas.width, yLoc);
          ctx.stroke();
        }
        
        // Glitching digital metrics text overlay
        ctx.fillStyle = 'rgba(0, 229, 255, 0.6)';
        ctx.font = '9px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`CHRONO_INDEX: -${Math.floor(Math.random() * 899 + 100)}%`, 16, canvas.height - 35);
        ctx.fillText(`RESTORING QUANTUM INTERCEPT SECTOR...`, 16, canvas.height - 20);
      }

      // Render Float Node Details Tooltip (on Canvas)
      if (hoveredNodeRef.current) {
        const { helix, index } = hoveredNodeRef.current;
        const details = helix === 'withAI' ? activeStoryline.withAI[index] : activeStoryline.withoutAI[index];
        const proj = helix === 'withAI' ? withAINodesProj[index] : originalNodesProj[index];
        
        if (details) {
          // Render absolute premium mini-panel
          const boxW = 160;
          const boxH = 68;
          const boxX = Math.max(10, Math.min(canvas.width - boxW - 10, proj.screenX - boxW / 2));
          const boxY = Math.max(10, proj.screenY - boxH - 22);

          // Shadow backing
          ctx.fillStyle = 'rgba(3, 5, 16, 0.95)';
          ctx.strokeStyle = helix === 'withAI' ? '#A3FF12' : '#EF4444';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxW, boxH, 8);
          ctx.fill();
          ctx.stroke();

          // Header
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 9px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(`Semester ${index + 1}: ${details.title}`, boxX + 8, boxY + 16);
          
          // Label metric
          ctx.fillStyle = helix === 'withAI' ? '#A3FF12' : '#EF4444';
          ctx.font = '9px monospace';
          ctx.fillText(`Metric: ${details.label}`, boxX + 8, boxY + 31);
          
          // Risk status
          ctx.fillStyle = 'rgba(255,255,255,0.6)';
          ctx.font = '9px sans-serif';
          ctx.fillText(`Causal Risk Vector: ${details.prob}%`, boxX + 8, boxY + 46);
          
          // CTA helper
          ctx.fillStyle = '#00E5FF';
          ctx.font = 'bold 8px monospace';
          ctx.fillText(`[CLICK TO NAVIGATE]`, boxX + 8, boxY + 59);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // INTERACTIVE MOUSE EVENT HANDLERS
    const handleMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      // Check if clicked any node first
      let clickedNode = false;
      const originalNodes3D = Array.from({ length: 6 }, (_, i) => computeNodeCoords(i, false));
      const withAINodes3D = Array.from({ length: 6 }, (_, i) => computeNodeCoords(i, true));

      const checkClick = (nodes3D: typeof originalNodes3D, helix: 'original' | 'withAI') => {
        for (let i = 0; i < 6; i++) {
          const n = nodes3D[i];
          const proj = project(n.x, n.y, n.z);
          const dist = Math.hypot(mouseX - proj.screenX, mouseY - proj.screenY);
          
          if (dist < 18) {
            onSelectStep(i + 1);
            synthRef.current?.playTick();
            clickedNode = true;
            break;
          }
        }
      };

      checkClick(originalNodes3D, 'original');
      if (!clickedNode && (isIntervention || isRewinding)) {
        checkClick(withAINodes3D, 'withAI');
      }

      if (!clickedNode) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      if (isDraggingRef.current) {
        // Drag rotation
        const deltaX = e.clientX - previousMousePositionRef.current.x;
        const deltaY = e.clientY - previousMousePositionRef.current.y;
        
        angleYRef.current += deltaX * 0.007;
        
        // Clamp X axis rotation to avoid flipping upside down
        angleXRef.current = Math.max(-Math.PI / 3.5, Math.min(Math.PI / 3.5, angleXRef.current + deltaY * 0.007));
        
        previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      } else {
        // Hover checking
        const originalNodes3D = Array.from({ length: 6 }, (_, i) => computeNodeCoords(i, false));
        const withAINodes3D = Array.from({ length: 6 }, (_, i) => computeNodeCoords(i, true));
        
        let foundHover: typeof hoveredNodeRef.current = null;
        
        const checkHover = (nodes3D: typeof originalNodes3D, helix: 'original' | 'withAI') => {
          for (let i = 0; i < 6; i++) {
            const n = nodes3D[i];
            const proj = project(n.x, n.y, n.z);
            const dist = Math.hypot(mouseX - proj.screenX, mouseY - proj.screenY);
            if (dist < 18) {
              foundHover = { helix, index: i };
              break;
            }
          }
        };

        checkHover(originalNodes3D, 'original');
        if (!foundHover && (isIntervention || isRewinding)) {
          checkHover(withAINodes3D, 'withAI');
        }

        if (JSON.stringify(hoveredNodeRef.current) !== JSON.stringify(foundHover)) {
          if (foundHover) {
            synthRef.current?.playTick();
          }
          hoveredNodeRef.current = foundHover;
        }
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [step, isPlaying, isRewinding, isIntervention, activeStoryline, speed]);

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-4 left-4 bg-black/60 border border-white/5 px-2.5 py-1 rounded text-[8px] font-mono text-slate-500 pointer-events-none tracking-wider">
        [3D ROTATABLE] DRAG TO SWEEP | HOVER FOR TELEMETRY
      </div>
    </div>
  );
};

// ==========================================
// FULLSCREEN METRIC SUMMARY HUD REPORT
// ==========================================
const EndingMetricsHUD = ({ 
  storyline, 
  onRestart 
}: { 
  storyline: StudentStoryline; 
  onRestart: () => void; 
 }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 bg-[#02040c]/98 z-50 flex items-center justify-center p-4 md:p-8"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      
      {/* Decorative cyber corner highlights */}
      <div className="max-w-2xl w-full glassmorphism p-8 md:p-12 rounded-3xl border-[#A3FF12]/20 bg-gradient-to-b from-[#090f1d]/90 to-[#02040c] space-y-8 shadow-2xl relative">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#A3FF12]" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#A3FF12]" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#A3FF12]" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#A3FF12]" />

        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/30 mx-auto flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-[#A3FF12] animate-bounce" />
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wider">Simulation Concluded</h2>
          <p className="text-xs text-[#00E5FF] font-mono tracking-widest">COUNTERFACTUAL OUTCOMES COMPILED FOR {storyline.name.toUpperCase()}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          {/* Left panel: Path comparisons */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">Longitudinal Comparison</h3>
            
            <div className="space-y-3 font-mono text-xs">
              <div className="bg-red-500/5 border border-red-500/10 p-3.5 rounded-xl space-y-1">
                <span className="text-[10px] text-red-400 uppercase font-black">Original Future:</span>
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-sm">❌ Attrition Complete</span>
                  <span className="text-red-400">{storyline.beforeMetrics.cost}</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-1.5">
                  <div className="bg-red-500 h-full rounded-full" style={{ width: `${storyline.beforeMetrics.dropout}%` }} />
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 pt-0.5">
                  <span>Dropout Risk: {storyline.beforeMetrics.dropout}%</span>
                  <span>Grad Likelihood: {storyline.beforeMetrics.grad}%</span>
                </div>
              </div>

              <div className="bg-[#A3FF12]/5 border border-[#A3FF12]/10 p-3.5 rounded-xl space-y-1">
                <span className="text-[10px] text-[#A3FF12] uppercase font-black">AI Rewritten Future:</span>
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold text-sm">🎓 Degree Conferred</span>
                  <span className="text-[#A3FF12]">{storyline.afterMetrics.roi}</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-1.5">
                  <div className="bg-[#A3FF12] h-full rounded-full" style={{ width: `${storyline.afterMetrics.grad}%` }} />
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 pt-0.5">
                  <span>Dropout Risk: {storyline.afterMetrics.dropout}%</span>
                  <span>Grad Likelihood: {storyline.afterMetrics.grad}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: System Diagnostics */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-white/5 pb-2">Institution ROI Metrics</h3>
            
            <div className="grid grid-cols-2 gap-3 font-mono">
              <div className="bg-black/40 border border-white/5 p-3 rounded-xl">
                <span className="text-[8px] text-slate-500 uppercase block">Retention Impact</span>
                <span className="text-lg font-black text-white">+1</span>
                <p className="text-[9px] text-[#A3FF12]">Saved Enrollment</p>
              </div>
              <div className="bg-black/40 border border-white/5 p-3 rounded-xl">
                <span className="text-[8px] text-slate-500 uppercase block">Net Savings</span>
                <span className="text-lg font-black text-white">{storyline.afterMetrics.roi.split(' ')[0]}</span>
                <p className="text-[9px] text-[#00E5FF]">Institution Capital</p>
              </div>
              <div className="bg-black/40 border border-white/5 p-3 rounded-xl">
                <span className="text-[8px] text-slate-500 uppercase block">Risk Deflection</span>
                <span className="text-lg font-black text-white">-{storyline.beforeMetrics.dropout - storyline.afterMetrics.dropout}%</span>
                <p className="text-[9px] text-[#A3FF12]">Causal Mitigation</p>
              </div>
              <div className="bg-black/40 border border-white/5 p-3 rounded-xl">
                <span className="text-[8px] text-slate-500 uppercase block">Tinto Index</span>
                <span className="text-lg font-black text-white">Positive</span>
                <p className="text-[9px] text-slate-400">Social Integration</p>
              </div>
            </div>

            <div className="bg-[#00E5FF]/5 border border-[#00E5FF]/10 p-3 rounded-xl flex gap-3 items-center">
              <Sparkles className="w-5 h-5 text-[#00E5FF] flex-shrink-0" />
              <p className="text-[10px] text-slate-300 leading-tight">
                AI intervention has successfully stabilized academic and financial stressors, securing long-term retention.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4 border-t border-white/5">
          <button
            onClick={onRestart}
            className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Replay Simulation
          </button>
          
          <Link
            href="/dashboard"
            className="px-6 py-2.5 rounded-full bg-[#A3FF12] text-black hover:scale-105 transition-transform text-xs font-black cursor-pointer flex items-center justify-center gap-1.5"
          >
            Go to Main Dashboard <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// POETIC WRITING OUT SLOGAN PAGE
// ==========================================
const PoeticSloganScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');

  useEffect(() => {
    let active = true;
    const runSequence = async () => {
      // Line 1 typing
      const str1 = "EduForesight AI doesn't predict dropouts.";
      for (let i = 0; i <= str1.length; i++) {
        if (!active) return;
        setLine1(str1.slice(0, i));
        await new Promise(r => setTimeout(r, 55));
      }

      await new Promise(r => setTimeout(r, 800));

      // Backspace "dropouts." (10 chars)
      for (let i = str1.length; i >= str1.length - 10; i--) {
        if (!active) return;
        setLine1(str1.slice(0, i));
        await new Promise(r => setTimeout(r, 30));
      }

      await new Promise(r => setTimeout(r, 400));

      // Type "futures."
      const suffix1 = "futures.";
      const prefix1 = str1.slice(0, str1.length - 10);
      for (let i = 0; i <= suffix1.length; i++) {
        if (!active) return;
        setLine1(prefix1 + suffix1.slice(0, i));
        await new Promise(r => setTimeout(r, 60));
      }

      await new Promise(r => setTimeout(r, 1200));

      // Line 2 typing
      const str2 = "It helps prevent them.";
      for (let i = 0; i <= str2.length; i++) {
        if (!active) return;
        setLine2(str2.slice(0, i));
        await new Promise(r => setTimeout(r, 60));
      }

      await new Promise(r => setTimeout(r, 2500));
      if (active) onComplete();
    };

    runSequence();
    return () => { active = false; };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#02040c] z-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      <div className="space-y-6 font-mono text-xl md:text-3xl font-black max-w-xl">
        <div className="text-slate-200 min-h-[40px] leading-snug">
          {line1}
          {line1 && <span className="w-2 h-7 bg-[#00E5FF] inline-block ml-1 animate-pulse" />}
        </div>
        <div className="text-[#A3FF12] min-h-[40px] leading-snug glow-text-primary">
          {line2}
          {line2 && <span className="w-2 h-7 bg-[#A3FF12] inline-block ml-1 animate-pulse" />}
        </div>
      </div>
    </div>
  );
};

// ==========================================
// DYNAMIC RADIAL & LINEAR GRAPH
// ==========================================
const CompTimeSeriesGraph = ({ 
  step, 
  isIntervention, 
  originalStory, 
  withAISort 
}: { 
  step: number; 
  isIntervention: boolean; 
  originalStory: number[]; 
  withAISort: number[]; 
}) => {
  return (
    <div className="glassmorphism p-4 rounded-2xl border-white/5 w-full h-full flex flex-col justify-between bg-black/35 relative overflow-hidden">
      <div className="flex justify-between items-center text-[8px] font-black text-slate-500 uppercase tracking-widest">
        <span>Causal Longitudinal Trajectory</span>
        <div className="flex gap-4 font-mono text-[8px]">
          <span className="text-[#EF4444] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#EF4444] rounded-full inline-block" /> Original Risk
          </span>
          <span className="text-[#A3FF12] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#A3FF12] rounded-full inline-block" /> Intervention Risk
          </span>
        </div>
      </div>

      <div className="flex-1 w-full relative mt-3 h-14">
        {/* Render simple visual coordinate spline background */}
        <svg className="w-full h-full overflow-visible">
          {/* Grid lines */}
          {[0, 1, 2, 3, 4, 5].map((idx) => {
            const x = `${(idx / 5) * 90 + 5}%`;
            return (
              <line 
                key={idx} 
                x1={x} y1="0%" x2={x} y2="100%" 
                stroke="rgba(255,255,255,0.03)" strokeWidth="1" 
              />
            );
          })}
          
          {/* Spline Path 1: Without AI (Dotted base, Solid progress) */}
          <path 
            d={originalStory.map((val, idx) => {
              const x = `${(idx / 5) * 90 + 5}%`;
              const y = `${100 - val * 0.95}%`;
              return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            fill="none"
            stroke="rgba(239, 68, 68, 0.2)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path 
            d={originalStory.slice(0, isIntervention ? 6 : step).map((val, idx) => {
              const x = `${(idx / 5) * 90 + 5}%`;
              const y = `${100 - val * 0.95}%`;
              return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
            }).join(' ')}
            fill="none"
            stroke="#EF4444"
            strokeWidth="2.2"
          />

          {/* Spline Path 2: With AI (Only active in intervention mode) */}
          {(isIntervention || step > 1) && (
            <>
              <path 
                d={withAISort.map((val, idx) => {
                  const x = `${(idx / 5) * 90 + 5}%`;
                  const y = `${100 - val * 0.95}%`;
                  return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                fill="none"
                stroke="rgba(163, 255, 18, 0.15)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <path 
                d={withAISort.slice(0, isIntervention ? step : 0).map((val, idx) => {
                  const x = `${(idx / 5) * 90 + 5}%`;
                  const y = `${100 - val * 0.95}%`;
                  return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}
                fill="none"
                stroke="#A3FF12"
                strokeWidth="2.2"
              />
            </>
          )}

          {/* Active node coordinates pulsing tracker */}
          {(() => {
            const currentStory = isIntervention ? withAISort : originalStory;
            const currentRisk = currentStory[step - 1] || 0;
            const markerX = `${((step - 1) / 5) * 90 + 5}%`;
            const markerY = `${100 - currentRisk * 0.95}%`;
            
            return (
              <circle
                cx={markerX}
                cy={markerY}
                r="4.5"
                fill={isIntervention ? '#A3FF12' : '#EF4444'}
                stroke="#FFFFFF"
                strokeWidth="1.2"
              />
            );
          })()}
        </svg>
      </div>

      <div className="flex justify-between text-[8px] font-mono text-slate-600 mt-1">
        <span>Sem 1</span>
        <span>Sem 2</span>
        <span>Sem 3</span>
        <span>Sem 4</span>
        <span>Sem 5</span>
        <span>Sem 6</span>
      </div>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT WRAPPER
// ==========================================
function CinematicReplayContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Flagship student selector list
  const flagshipStudents = mockStudents.filter(s => 
    ["STU-202", "STU-204", "STU-209", "STU-216", "STU-232"].includes(s.id)
  );

  const [selectedStudent, setSelectedStudent] = useState<Student>(flagshipStudents[0] || mockStudents[0]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // Simulation play state controls
  const [mode, setMode] = useState<'intro' | 'hud' | 'ending' | 'poetic'>('intro');
  const [introLogs, setIntroLogs] = useState<string[]>([]);
  const [step, setStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const [isRewinding, setIsRewinding] = useState(false);
  const [isIntervention, setIsIntervention] = useState(false);
  const [aiThinkingLogs, setAiThinkingLogs] = useState<string[]>([]);

  // Sound Synth singleton instantiation
  const synthRef = useRef<SoundEngine | null>(null);

  useEffect(() => {
    synthRef.current = new SoundEngine();
    return () => {
      synthRef.current?.stopDrone();
    };
  }, []);

  // Sync sound settings with engine
  useEffect(() => {
    synthRef.current?.setSoundEnabled(soundEnabled);
  }, [soundEnabled]);

  // Read studentId query param if present
  useEffect(() => {
    const queryId = searchParams.get('studentId');
    if (queryId) {
      const match = mockStudents.find(s => s.id === queryId);
      if (match) {
        setSelectedStudent(match);
      }
    }
  }, [searchParams]);

  // Load storyline mapping
  const activeStoryline = getStoryline(selectedStudent);

  // Narrator typewriter simulator
  const [typedNarration, setTypedNarration] = useState('');
  useEffect(() => {
    const activePath = isIntervention ? activeStoryline.withAI : activeStoryline.withoutAI;
    const currentScene = activePath[step - 1];
    if (!currentScene) return;

    const fullText = currentScene.narration;
    setTypedNarration('');
    
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTypedNarration(fullText.slice(0, index + 1));
        index++;
        if (index % 3 === 0) {
          synthRef.current?.playTick();
        }
      } else {
        clearInterval(interval);
      }
    }, 25 / speed);

    return () => clearInterval(interval);
  }, [step, isIntervention, selectedStudent, speed]);

  // BOOT SEQUENCER (INTRO MODE)
  useEffect(() => {
    if (mode !== 'intro') return;
    
    const logs = [
      "INITIALIZING CAUSAL NEXUS SIMULATOR...",
      "LOADING MULTI-VECTOR TEMPORAL COORDINATES...",
      "ESTABLISHING TINTO ENGAGEMENT MATRIX FIELDS...",
      "COMPILING RETENTION COUNTERFACTUAL SCHEMES...",
      "STABILIZING QUANTUM COGNITIVE CORE STATE...",
      "SYSTEM DECK ONLINE. STANDBY FOR EMULATION."
    ];

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < logs.length) {
        setIntroLogs(prev => [...prev, logs[idx]]);
        synthRef.current?.playTick();
        idx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setMode('hud');
          setIsPlaying(true);
          synthRef.current?.init(); // Triggers spatial drone context initialization
        }, 1200);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [mode]);

  // SIMULATION CLOCK STEP LOOP
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isPlaying && !isRewinding) {
      const baseDuration = step === 6 ? 4200 : 3200;
      interval = setInterval(() => {
        setStep(prev => {
          if (prev < 6) {
            synthRef.current?.playTick();
            return prev + 1;
          } else {
            setIsPlaying(false);
            return prev;
          }
        });
      }, baseDuration / speed);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, isRewinding, speed, step]);

  // AUTO-REWIND TRIGGERS ONCE DETECTING ATTRITION AT STEP 6
  useEffect(() => {
    if (step === 6 && !isIntervention && !isPlaying && !isRewinding && mode === 'hud') {
      const timer = setTimeout(() => {
        setIsRewinding(true);
        setIsPlaying(false);
        synthRef.current?.playRewind();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step, isIntervention, isPlaying, isRewinding, mode]);

  // REWIND BACKSPACE SEQUENCER
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isRewinding) {
      timer = setInterval(() => {
        setStep(prev => {
          if (prev > 1) {
            return prev - 1;
          } else {
            clearInterval(timer!);
            setIsRewinding(false);
            setIsIntervention(true);
            setIsPlaying(true); // resume counterfactual play
            synthRef.current?.playIntervention();
            return 1;
          }
        });
      }, 350);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRewinding]);

  // TRANSITION TO METRICS REPORT AT STEP 6 GRADUATION
  useEffect(() => {
    if (step === 6 && isIntervention && !isPlaying && !isRewinding && mode === 'hud') {
      const timer = setTimeout(() => {
        setMode('ending');
        synthRef.current?.playGraduation();
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [step, isIntervention, isPlaying, isRewinding, mode]);

  // LIVE AI CAUSAL LOGS TYPEWRITER COMPILER
  useEffect(() => {
    setAiThinkingLogs([]);
    const logs = activeStoryline.aiLogs[step - 1] || [];
    let idx = 0;
    
    const interval = setInterval(() => {
      if (idx < logs.length) {
        setAiThinkingLogs(prev => [...prev, logs[idx]]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [step, isIntervention, selectedStudent]);

  // Reset Simulation variables
  const handleRestart = () => {
    setIsIntervention(false);
    setIsRewinding(false);
    setStep(1);
    setIsPlaying(true);
    setMode('hud');
    synthRef.current?.playTick();
  };

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowSearchDropdown(false);
    setIsIntervention(false);
    setIsRewinding(false);
    setStep(1);
    setIsPlaying(true);
    setMode('hud');
    router.replace(`/dashboard/decision-replay?studentId=${student.id}`);
  };

  const currentScene = isIntervention 
    ? activeStoryline.withAI[step - 1] 
    : activeStoryline.withoutAI[step - 1];

  const currentRisk = currentScene?.prob ?? 0;

  // Real-time calculation parameters
  const causalLoad = isIntervention 
    ? Math.max(10, Math.round(25 - (step * 3.2))) 
    : Math.min(99, Math.round(15 + (step * 14)));

  const persistenceIndex = isIntervention
    ? Math.min(99, Math.round(75 + (step * 4.2)))
    : Math.max(5, Math.round(90 - (step * 13.5)));

  return (
    <div className="h-screen w-full text-white font-sans bg-[#030510] relative overflow-hidden select-none flex flex-col">
      <JudgeBadge
        sectionTitle="AI Immersive Decision Replay Console"
        innovation="Rebuilds the decision simulation as an interactive 3D-rotatable double-helix spline timeline representing parallel realities."
        complexity="Features a responsive custom HTML5 canvas projection loop, physical particle flow fields, falling decay embers, and a real-time Web Audio Synthesizer."
        impact="Connects cognitive academic retention data with deep sensory indicators, keeping institution planners engaged with prevention ROI."
        scale="Calculated dynamically for all mock database profiles."
        researchBasis="Leverages Tinto's integration indices to visualize longitudinal stress points and counterfactual recovery arcs."
      />

      {/* PHASE 1: CYBER BOOT INTRO OVERLAY */}
      <AnimatePresence>
        {mode === 'intro' && (
          <motion.div
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#030510] z-50 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
            
            <div className="space-y-6 max-w-md w-full relative z-10 p-8 glassmorphism rounded-2xl border-white/5 bg-black/60 shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-accent/20 border border-[#00E5FF]/40 mx-auto flex items-center justify-center relative">
                <Sparkles className="w-6 h-6 text-[#00E5FF] animate-pulse" />
                <motion.div 
                  className="absolute -inset-2 rounded-full border border-accent/20 blur-[2px]"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </div>

              <div className="text-left font-mono text-[10px] text-[#00E5FF] space-y-3 min-h-[160px]">
                {introLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 items-center leading-tight">
                    <span className="text-[#A3FF12] font-black">&gt;&gt;</span>
                    <span className={idx === introLogs.length - 1 ? "text-white font-bold" : "opacity-80"}>
                      {log}
                    </span>
                  </div>
                ))}
                
                {introLogs.length < 6 && (
                  <div className="flex gap-1 items-center">
                    <span className="text-[#A3FF12] font-black">&gt;&gt;</span>
                    <span className="w-1.5 h-3 bg-[#00E5FF] animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PHASE 2: HUD WORKSPACE DECK */}
      {mode === 'hud' && (
        <div className="w-full h-full flex flex-col lg:flex-row relative z-10 p-6 gap-6 justify-between overflow-hidden">
          
          {/* LEFT COMMAND SIDEBAR PANEL */}
          <div className="w-full lg:w-72 flex flex-col gap-4 flex-shrink-0 z-20">
            {/* Student ID Profile Card */}
            <div className="glassmorphism p-4 rounded-2xl border-white/5 bg-black/20 flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#00E5FF]/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#00E5FF]/40" />
              
              <div className="flex justify-between items-center text-[8px] font-black tracking-widest text-slate-500 uppercase font-mono">
                <span>SUBJECT SYSTEM DATA</span>
                <div className="relative">
                  <button
                    onClick={() => setShowSearchDropdown(!showSearchDropdown)}
                    className="p-1 rounded bg-white/5 text-slate-400 hover:text-white cursor-pointer hover:bg-white/10 transition-colors flex items-center gap-1 text-[8px]"
                  >
                    <Search className="w-2.5 h-2.5" /> FILE INDEX
                  </button>
                  <AnimatePresence>
                    {showSearchDropdown && (
                      <>
                        <div className="fixed inset-0 z-20" onClick={() => setShowSearchDropdown(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute right-0 mt-2 bg-[#0c101b] border border-white/10 rounded-xl w-52 max-h-48 overflow-y-auto z-30 shadow-2xl divide-y divide-white/5 text-[10px]"
                        >
                          {flagshipStudents.map(s => (
                            <button
                              key={s.id}
                              onClick={() => handleSelectStudent(s)}
                              className="w-full px-3 py-2 text-left hover:bg-white/5 text-white cursor-pointer transition-colors flex justify-between items-center"
                            >
                              <span>{s.name}</span>
                              <span className="text-[8px] font-mono opacity-50 bg-white/5 px-1 rounded">{s.id}</span>
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-1">
                <div className="relative">
                  <img src={selectedStudent.photo} alt={selectedStudent.name} className="w-12 h-12 rounded-full border border-white/10 bg-slate-900" />
                  <div className={`absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full flex items-center justify-center border border-[#030510] text-[8px] ${
                    selectedStudent.status === 'Critical' ? 'bg-red-500 text-white' : 
                    selectedStudent.status === 'At Risk' ? 'bg-amber-500 text-white' : 'bg-[#A3FF12] text-black'
                  }`}>
                    {selectedStudent.status === 'Critical' ? 'C' : selectedStudent.status === 'At Risk' ? 'R' : 'S'}
                  </div>
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-black truncate text-white uppercase tracking-wider">{selectedStudent.name}</h4>
                  <p className="text-[9px] text-[#00E5FF] font-mono uppercase truncate">{selectedStudent.department}</p>
                  <p className="text-[9px] text-slate-500 font-mono">ID: {selectedStudent.id}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/5 font-mono text-[9px] text-slate-400">
                <div className="bg-black/20 p-2 rounded">
                  <span className="block text-[7px] text-slate-500 uppercase">CGPA INDEX</span>
                  <span className="text-white font-bold text-xs">{selectedStudent.cgpa} / 4.00</span>
                </div>
                <div className="bg-black/20 p-2 rounded">
                  <span className="block text-[7px] text-slate-500 uppercase">ATTENDANCE</span>
                  <span className="text-white font-bold text-xs">{selectedStudent.attendance}%</span>
                </div>
              </div>
            </div>

            {/* Playback Controls Panel */}
            <div className="glassmorphism p-4 rounded-2xl border-white/5 bg-black/20 flex flex-col gap-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase font-mono">DECK TIMELINE CONTROLS</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`p-1 rounded cursor-pointer hover:bg-white/5 transition-colors ${
                      soundEnabled ? 'text-[#A3FF12]' : 'text-slate-500'
                    }`}
                    title={soundEnabled ? "Mute Synthesizer" : "Unmute Synthesizer"}
                  >
                    {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={handleRestart}
                    className="p-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 cursor-pointer transition-colors"
                    title="Restart Simulation"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Main Playback trigger */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setIsPlaying(!isPlaying);
                    synthRef.current?.playTick();
                  }}
                  className={`flex-1 py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs font-black cursor-pointer transition-all ${
                    isPlaying 
                      ? 'bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20' 
                      : 'bg-[#A3FF12] text-black hover:scale-103 shadow-lg shadow-[#A3FF12]/10'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> PAUSE EMULATION
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" fill="currentColor" /> RUN CAUSAL SIMULATION
                    </>
                  )}
                </button>
              </div>

              {/* Simulation speed controller */}
              <div className="flex justify-between items-center bg-black/30 p-1.5 rounded-xl border border-white/5">
                <span className="text-[8px] font-mono text-slate-500 pl-1">CLOCK VELOCITY</span>
                <div className="flex gap-1 text-[8.5px] font-mono">
                  {[0.5, 1, 2].map(s => (
                    <button
                      key={s}
                      onClick={() => {
                        setSpeed(s);
                        synthRef.current?.playTick();
                      }}
                      className={`px-2 py-1 rounded cursor-pointer transition-all ${
                        speed === s 
                          ? 'bg-[#00E5FF] text-black font-extrabold shadow' 
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Sequential Overrides buttons */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1 block">MANUAL SCENE BLOCK SCANNER</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[1, 2, 3, 4, 5, 6].map(idx => {
                    const isActive = step === idx;
                    const isPassed = step > idx;
                    
                    let bgClass = 'bg-white/5 text-slate-400 border border-transparent';
                    if (isActive) {
                      bgClass = isIntervention 
                        ? 'bg-[#A3FF12]/10 border border-[#A3FF12]/30 text-[#A3FF12] font-black'
                        : 'bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#00E5FF] font-black';
                    } else if (isPassed) {
                      bgClass = isIntervention 
                        ? 'bg-[#10B981]/5 text-[#10B981] border border-[#10B981]/15'
                        : 'bg-red-500/5 text-red-400 border border-red-500/10';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setStep(idx);
                          setIsPlaying(false);
                          synthRef.current?.playTick();
                        }}
                        className={`py-1.5 text-[9px] rounded-lg font-mono text-center cursor-pointer transition-all ${bgClass}`}
                      >
                        SEM {idx}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* CENTER GRAPHICS ENGINE PANEL */}
          <div className="flex-1 flex flex-col min-w-0 h-full relative justify-between gap-6">
            
            {/* Immersive 3D Spline Canvas Container */}
            <div className="flex-1 min-h-[300px] bg-gradient-to-b from-[#0b101c]/30 to-transparent border border-white/5 rounded-3xl overflow-hidden relative shadow-inner">
              <QuantumTimelineCanvas
                step={step}
                isPlaying={isPlaying}
                isRewinding={isRewinding}
                isIntervention={isIntervention}
                activeStoryline={activeStoryline}
                soundEnabled={soundEnabled}
                synthRef={synthRef}
                onSelectStep={(s) => {
                  setStep(s);
                  setIsPlaying(false);
                }}
                speed={speed}
              />

              {/* Holographic HUD status indicator (top-right of Canvas) */}
              <div className="absolute top-4 right-4 bg-black/60 border border-white/5 px-2.5 py-1.5 rounded-xl font-mono text-[9px] pointer-events-none flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full inline-block ${
                  isRewinding ? 'bg-[#00E5FF] animate-ping' : 
                  isIntervention ? 'bg-[#A3FF12]' : 'bg-[#EF4444] animate-pulse'
                }`} />
                <span className="text-slate-300">
                  {isRewinding ? 'REWINDING CAUSAL VECTOR' : 
                   isIntervention ? 'COUNTERFACTUAL EMULATION: ACTIVE' : 'STANDARD ATTRITION PATH'}
                </span>
              </div>
            </div>

            {/* Immersive Centerpiece Narrative Card */}
            <div className="relative w-full z-10 flex-shrink-0">
              <AnimatePresence mode="wait">
                {currentScene && (
                  <motion.div
                    key={`${step}-${isIntervention}-${selectedStudent.id}`}
                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -15, scale: 0.98 }}
                    transition={{ duration: 0.45 }}
                    className={`p-6 rounded-2xl border text-center space-y-4 relative overflow-hidden transition-all duration-500 shadow-xl ${
                      isIntervention 
                        ? 'bg-gradient-to-b from-[#0e1c14]/70 to-[#030510]/95 border-[#A3FF12]/20' 
                        : step === 6 
                          ? 'bg-gradient-to-b from-[#220d0f]/70 to-[#030510]/95 border-red-500/20' 
                          : 'bg-gradient-to-b from-[#090f1d]/70 to-[#030510]/95 border-white/5'
                    }`}
                  >
                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">
                      <span>SEMESTER {step} STATUS REPORT</span>
                      <span className={isIntervention ? 'text-[#A3FF12]' : 'text-[#00E5FF]'}>
                        {isIntervention ? 'OPTIMIZED CAUSAL INDEX' : 'DEFAULT MATRIX PATH'}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-black uppercase text-white tracking-wide">
                        {currentScene.title}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed italic">
                        "{typedNarration}"
                      </p>
                    </div>

                    <div className="flex justify-center items-center gap-6 pt-2 font-mono">
                      <div>
                        <span className="text-[7.5px] text-slate-500 block uppercase">dropout probability</span>
                        <span className={`text-sm font-black ${
                          isIntervention ? 'text-[#A3FF12]' : currentRisk >= 60 ? 'text-[#EF4444]' : 'text-[#00E5FF]'
                        }`}>
                          {currentRisk}% Risk factor
                        </span>
                      </div>
                      <div className="w-[1px] h-6 bg-white/5" />
                      <div>
                        <span className="text-[7.5px] text-slate-500 block uppercase">emotional rating</span>
                        <div className="flex items-center gap-1.5 text-xs text-white justify-center">
                          {currentScene.emotion === 'smile' && <Smile className="w-4 h-4 text-[#A3FF12]" />}
                          {currentScene.emotion === 'meh' && <Smile className="w-4 h-4 text-amber-400" />}
                          {currentScene.emotion === 'frown' && <Frown className="w-4 h-4 text-orange-400" />}
                          {currentScene.emotion === 'grad' && <GraduationCap className="w-4 h-4 text-[#A3FF12] animate-bounce" />}
                          <span className="uppercase text-[9px] font-bold">
                            {currentScene.emotion === 'grad' ? 'Graduating' : currentScene.emotion}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Glitch Rewrite CTA at step 6 dropout */}
                    {!isIntervention && step === 6 && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="pt-2 flex flex-col items-center gap-2"
                      >
                        <span className="text-[8px] text-red-500 tracking-widest font-mono uppercase animate-pulse">
                          CAUSAL COLLAPSE: INTERCEPT PROTOCOL RECOMMENDED
                        </span>
                        <button
                          onClick={() => {
                            setIsRewinding(true);
                            setIsPlaying(false);
                            synthRef.current?.playRewind();
                          }}
                          className="px-6 py-2.5 bg-[#A3FF12] text-black font-black text-xs rounded-full cursor-pointer hover:scale-105 transition-transform flex items-center gap-1.5 shadow-lg shadow-[#A3FF12]/20"
                        >
                          <Sparkles className="w-3.5 h-3.5 fill-black" /> ✨ REWRITE THE FUTURE
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT DIAGNOSTICS & TELEMETRY PANEL */}
          <div className="w-full lg:w-72 flex flex-col gap-4 flex-shrink-0 z-20 justify-between h-full">
            {/* Live AI Thinking Terminal */}
            <div className="glassmorphism p-4 rounded-2xl border-white/5 bg-black/20 flex flex-col gap-3 flex-1 min-h-[140px] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#00E5FF]/40" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#00E5FF]/40" />
              
              <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase font-mono">AI REAL-TIME CAUSAL STREAM</span>
              <div className="bg-black/50 border border-white/5 p-3 rounded-xl font-mono text-[9px] text-[#00E5FF] h-[100px] lg:h-[130px] overflow-y-auto space-y-1.5">
                {aiThinkingLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 leading-tight">
                    <span className="text-slate-600 font-bold">&gt;</span>
                    <span className={idx === aiThinkingLogs.length - 1 ? "text-white" : "opacity-80"}>
                      {log}
                    </span>
                  </div>
                ))}
                <div className="flex gap-1.5 items-center">
                  <span className="text-slate-600 font-bold">&gt;</span>
                  <span className="w-1.5 h-3 bg-[#00E5FF] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Circular Telemetry dials */}
            <div className="glassmorphism p-4 rounded-2xl border-white/5 bg-black/20 grid grid-cols-2 gap-3 relative overflow-hidden">
              <div className="space-y-2 text-center font-mono">
                <span className="text-[8px] text-slate-500 uppercase tracking-wider block">CAUSAL LOAD</span>
                <div className="relative w-12 h-12 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.02)" strokeWidth="3" fill="transparent" />
                    <circle 
                      cx="24" cy="24" r="20" 
                      stroke={causalLoad >= 70 ? '#EF4444' : '#00E5FF'} 
                      strokeWidth="3" fill="transparent"
                      strokeDasharray={2 * Math.PI * 20}
                      strokeDashoffset={2 * Math.PI * 20 * (1 - causalLoad / 100)}
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-black text-[10px] text-white">
                    {causalLoad}%
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-center font-mono">
                <span className="text-[8px] text-slate-500 uppercase tracking-wider block">PERSISTENCE IDX</span>
                <div className="relative w-12 h-12 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.02)" strokeWidth="3" fill="transparent" />
                    <circle 
                      cx="24" cy="24" r="20" 
                      stroke={isIntervention ? '#A3FF12' : '#FBBF24'} 
                      strokeWidth="3" fill="transparent"
                      strokeDasharray={2 * Math.PI * 20}
                      strokeDashoffset={2 * Math.PI * 20 * (1 - persistenceIndex / 100)}
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-black text-[10px] text-white">
                    {persistenceIndex}%
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom mini curves graph */}
            <div className="h-28 flex-shrink-0">
              <CompTimeSeriesGraph
                step={step}
                isIntervention={isIntervention}
                originalStory={activeStoryline.withoutAI.map(s => s.prob)}
                withAISort={activeStoryline.withAI.map(s => s.prob)}
              />
            </div>
          </div>

        </div>
      )}

      {/* PHASE 3: SUMMARY REPORT HUD OVERLAY */}
      {mode === 'ending' && (
        <EndingMetricsHUD 
          storyline={activeStoryline}
          onRestart={() => {
            setMode('poetic');
          }}
        />
      )}

      {/* PHASE 4: POETIC SUMMARY GRAPHICS SLOGAN */}
      {mode === 'poetic' && (
        <PoeticSloganScreen
          onComplete={handleRestart}
        />
      )}
    </div>
  );
}

export default function DecisionReplayPage() {
  return (
    <Suspense fallback={
      <div className="w-full h-full flex flex-col items-center justify-center py-24 text-sm text-slate-500 bg-[#030510]">
        <div className="w-8 h-8 rounded-full border-t-2 border-[#00E5FF] animate-spin mb-4" />
        Syncing causal sequence models...
      </div>
    }>
      <CinematicReplayPageContent />
    </Suspense>
  );
}

function CinematicReplayPageContent() {
  return <CinematicReplayContent />;
}
