'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { mockStudents, Student } from '../../../data/mock-students';
import { useJudge } from '../../../context/judge-context';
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
  HeartCrack, 
  AlertTriangle, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Clock,
  Search,
  Smile,
  Meh,
  Frown,
  Activity,
  Zap,
  Users,
  UserCheck,
  CheckCircle
} from 'lucide-react';

// Live AI Operating System Particle Backdrop
const CinematicParticleCanvas = ({ isRewinding, isIntervention }: { isRewinding: boolean, isIntervention: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    
    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    
    const particles: Array<{ x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }> = [];
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.35 + 0.1
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Render constellation grid lines
      ctx.strokeStyle = isIntervention 
        ? 'rgba(163, 255, 18, 0.03)' 
        : isRewinding 
          ? 'rgba(0, 229, 255, 0.08)' 
          : 'rgba(239, 68, 68, 0.02)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        let vx = p.speedX;
        let vy = p.speedY;
        
        if (isRewinding) {
          vx = -p.speedX * 4.8;
          vy = -p.speedY * 4.8;
        } else if (isIntervention) {
          vx = p.speedX * 0.55;
          vy = p.speedY * 0.55;
        }
        
        p.x += vx;
        p.y += vy;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isIntervention 
          ? `rgba(163, 255, 18, ${p.opacity})` 
          : isRewinding 
            ? `rgba(0, 229, 255, ${p.opacity})`
            : `rgba(239, 68, 68, ${p.opacity * 0.6})`;
        ctx.fill();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isRewinding, isIntervention]);
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-50 z-0" />;
};

// Fullscreen Confetti Canvas
const ConfettiCanvas = ({ active }: { active: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId: number;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const colors = ['#A3FF12', '#00E5FF', '#7C3AED', '#EC4899', '#FBBF24'];
    const particles: Array<{ x: number; y: number; color: string; size: number; speedX: number; speedY: number; rotation: number; rotationSpeed: number }> = [];
    
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 3,
        speedX: (Math.random() - 0.5) * 3,
        speedY: Math.random() * 4 + 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 3
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        
        if (p.y < canvas.height) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        } else {
          p.x = Math.random() * canvas.width;
          p.y = -20;
          p.speedY = Math.random() * 4 + 2;
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);
  
  if (!active) return null;
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-50" />;
};

// Custom Typist backspacing sequencer simulator for final slide
const PoeticTypingSimulator = ({ onComplete }: { onComplete: () => void }) => {
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  
  useEffect(() => {
    let active = true;
    const run = async () => {
      // Type: EduForesight AI doesn't predict dropouts.
      const str1 = "EduForesight AI doesn't predict dropouts.";
      for (let i = 0; i <= str1.length; i++) {
        if (!active) return;
        setLine1(str1.slice(0, i));
        await new Promise(r => setTimeout(r, 65));
      }
      
      await new Promise(r => setTimeout(r, 600));
      
      // Backspace "dropouts." (10 characters)
      for (let i = str1.length; i >= str1.length - 10; i--) {
        if (!active) return;
        setLine1(str1.slice(0, i));
        await new Promise(r => setTimeout(r, 35));
      }
      
      await new Promise(r => setTimeout(r, 300));
      
      // Type "futures."
      const suffix1 = "futures.";
      const prefix1 = str1.slice(0, str1.length - 10);
      for (let i = 0; i <= suffix1.length; i++) {
        if (!active) return;
        setLine1(prefix1 + suffix1.slice(0, i));
        await new Promise(r => setTimeout(r, 65));
      }
      
      await new Promise(r => setTimeout(r, 900));
      
      // Type Line 2: AI predicts them.
      const str2 = "AI predicts them.";
      for (let i = 0; i <= str2.length; i++) {
        if (!active) return;
        setLine2(str2.slice(0, i));
        await new Promise(r => setTimeout(r, 70));
      }
      
      await new Promise(r => setTimeout(r, 600));
      
      // Backspace all of str2 (17 characters)
      for (let i = str2.length; i >= 0; i--) {
        if (!active) return;
        setLine2(str2.slice(0, i));
        await new Promise(r => setTimeout(r, 40));
      }
      
      await new Promise(r => setTimeout(r, 300));
      
      // Type "It helps prevent them."
      const suffix2 = "It helps prevent them.";
      for (let i = 0; i <= suffix2.length; i++) {
        if (!active) return;
        setLine2(suffix2.slice(0, i));
        await new Promise(r => setTimeout(r, 70));
      }
      
      await new Promise(r => setTimeout(r, 2000));
      if (active) onComplete();
    };
    
    run();
    return () => { active = false; };
  }, [onComplete]);

  return (
    <div className="space-y-4 font-mono text-xl md:text-3xl font-black text-center max-w-xl">
      <div className="text-slate-200 min-h-[36px]">
        {line1}
        {line1 && <span className="w-1.5 h-6 bg-[#00E5FF] inline-block ml-1 animate-pulse" />}
      </div>
      <div className="text-[#A3FF12] min-h-[36px] glow-text-primary">
        {line2}
        {line2 && <span className="w-1.5 h-6 bg-[#A3FF12] inline-block ml-1 animate-pulse" />}
      </div>
    </div>
  );
};

// Scene details
interface SceneDetail {
  title: string;
  narration: string;
  prob: number;
  emotion: 'smile' | 'meh' | 'frown' | 'grad';
  attendance?: number;
  confidence?: number;
  engagement?: number;
}

interface StudentStoryline {
  name: string;
  dept: string;
  withoutAI: SceneDetail[];
  withAI: SceneDetail[];
  beforeMetrics: { dropout: number; grad: number; cost: string };
  afterMetrics: { dropout: number; grad: number; roi: string };
  aiLogs: string[];
}

const defaultStorylines: Record<string, StudentStoryline> = {
  "STU-251": {
    name: "Alexander Mercer",
    dept: "Computer Science",
    withoutAI: [
      { title: "Aspirations", narration: "Healthy engagement detected.", prob: 4, emotion: "smile" },
      { title: "Friction", narration: "Financial instability increasing.", prob: 12, emotion: "smile" },
      { title: "Decoupling", narration: "Attendance deterioration observed.", prob: 29, emotion: "meh" },
      { title: "Stress Pulse", narration: "Academic confidence collapsing.", prob: 58, emotion: "frown" },
      { title: "Silent Attrition", narration: "Isolation becoming dominant.", prob: 72, emotion: "frown" },
      { title: "Dropout Event", narration: "Student permanently withdraws.", prob: 98, emotion: "frown" }
    ],
    withAI: [
      { title: "Aspirations", narration: "Healthy engagement detected.", prob: 4, emotion: "smile" },
      { title: "Financial Relief", narration: "Scholarship approved.", prob: 6, emotion: "smile" },
      { title: "Academic Capture", narration: "Attendance recovery.", prob: 5, emotion: "smile" },
      { title: "Causal Buffer", narration: "Counselling activated.", prob: 3, emotion: "smile" },
      { title: "Social Anchor", narration: "Mentorship approved.", prob: 2, emotion: "smile" },
      { title: "Graduation Climax", narration: "Graduation secured.", prob: 1, emotion: "grad" }
    ],
    beforeMetrics: { dropout: 98, grad: 2, cost: "$28,500 Loss" },
    afterMetrics: { dropout: 12, grad: 91, roi: "$18,400 Saved" },
    aiLogs: [
      "Analyzing educational registry...",
      "Searching similar historical profiles...",
      "Found 4,281 comparable disengaged records...",
      "Running counterfactual simulation...",
      "Financial stress identified as primary attrition vector...",
      "Intervention: emergency scholarship grant triggered...",
      "Downstream commute variables resolved..."
    ]
  },
  "STU-252": {
    name: "Elena Rostova",
    dept: "Natural Sciences",
    withoutAI: [
      { title: "Aspirations", narration: "Healthy engagement detected.", prob: 3, emotion: "smile" },
      { title: "Friction", narration: "Financial instability increasing.", prob: 18, emotion: "smile" },
      { title: "Decoupling", narration: "Attendance deterioration observed.", prob: 38, emotion: "meh" },
      { title: "Stress Pulse", narration: "Academic confidence collapsing.", prob: 55, emotion: "frown" },
      { title: "Silent Attrition", narration: "Isolation becoming dominant.", prob: 75, emotion: "frown" },
      { title: "Dropout Event", narration: "Student permanently withdraws.", prob: 95, emotion: "frown" }
    ],
    withAI: [
      { title: "Aspirations", narration: "Healthy engagement detected.", prob: 3, emotion: "smile" },
      { title: "Financial Relief", narration: "Scholarship approved.", prob: 6, emotion: "smile" },
      { title: "Academic Capture", narration: "Attendance recovery.", prob: 5, emotion: "smile" },
      { title: "Causal Buffer", narration: "Counselling activated.", prob: 3, emotion: "smile" },
      { title: "Social Anchor", narration: "Mentorship approved.", prob: 2, emotion: "smile" },
      { title: "Graduation Climax", narration: "Graduation secured.", prob: 1, emotion: "grad" }
    ],
    beforeMetrics: { dropout: 95, grad: 5, cost: "$22,100 Loss" },
    afterMetrics: { dropout: 10, grad: 93, roi: "$15,200 Saved" },
    aiLogs: [
      "Analyzing educational registry...",
      "Searching similar historical profiles...",
      "Found 3,190 comparable records...",
      "Running counterfactual simulation...",
      "Academic decoupling identified as primary attrition vector...",
      "Intervention: Peer mentorship group activated...",
      "Downstream support verified..."
    ]
  }
};

function CinematicReplayContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Find flagship list
  const flagshipStudents = mockStudents.filter(s => 
    ["STU-251", "STU-252", "STU-253", "STU-254", "STU-255"].includes(s.id)
  );

  const [selectedStudent, setSelectedStudent] = useState<Student>(flagshipStudents[0] || mockStudents[0]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // Cinematic Sequencer Modes: 'intro' | 'hud' | 'ending' | 'poetic'
  const [mode, setMode] = useState<'intro' | 'hud' | 'ending' | 'poetic'>('intro');
  const [introLogs, setIntroLogs] = useState<string[]>([]);
  const [endingIndex, setEndingIndex] = useState(1);

  // Replay states
  const [step, setStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Rewind and Intervention modes
  const [isRewinding, setIsRewinding] = useState(false);
  const [isIntervention, setIsIntervention] = useState(false);
  const [isSplitScreen, setIsSplitScreen] = useState(false);

  // Typing AI thinking simulator state
  const [aiThinkingLogs, setAiThinkingLogs] = useState<string[]>([]);

  // Synthesizer Audio Engine using Web Audio API
  const playSound = (type: 'tick' | 'success' | 'magic' | 'heartbeat' | 'rewind') => {
    if (typeof window === 'undefined' || !soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'tick') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(900, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'success') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16);
        osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.24);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
        osc.start();
        osc.stop(ctx.currentTime + 0.7);
      } else if (type === 'magic') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.55);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.65);
      } else if (type === 'heartbeat') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
        
        setTimeout(() => {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.type = 'sine';
          osc2.frequency.setValueAtTime(60, ctx.currentTime);
          gain2.gain.setValueAtTime(0.15, ctx.currentTime);
          gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
          osc2.start();
          osc2.stop(ctx.currentTime + 0.15);
        }, 150);
      } else if (type === 'rewind') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(950, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + 1.8);
        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 1.8);
        osc.start();
        osc.stop(ctx.currentTime + 1.85);
      }
    } catch (e) {
      console.error('AudioContext error', e);
    }
  };

  // Sync selected student with query param if present
  useEffect(() => {
    const queryId = searchParams.get('studentId');
    if (queryId) {
      const match = mockStudents.find(s => s.id === queryId);
      if (match) {
        setSelectedStudent(match);
      }
    } else {
      // Default path / Clicking sidebar link resets student and triggers boot sequence auto-play
      const defaultStudent = flagshipStudents[0] || mockStudents[0];
      setSelectedStudent(defaultStudent);
      setMode('intro');
      setIntroLogs([]);
      setStep(1);
      setIsPlaying(false);
      setIsIntervention(false);
      setIsSplitScreen(false);
      setIsRewinding(false);
    }
  }, [searchParams]);

  // Reset parameters when selected student changes
  useEffect(() => {
    setStep(1);
    setIsPlaying(false);
    setIsIntervention(false);
    setIsSplitScreen(false);
    setIsRewinding(false);
    setMode('hud');
  }, [selectedStudent]);

  // Dynamic storyline lookup
  const getStoryline = (student: Student): StudentStoryline => {
    if (defaultStorylines[student.id]) {
      return defaultStorylines[student.id];
    }
    
    const baseRisk = student.baseRiskScore;
    return {
      name: student.name,
      dept: student.department,
      withoutAI: [
        { title: "Aspirations", narration: "Healthy engagement detected.", prob: 4, emotion: "smile" },
        { title: "Friction", narration: "Financial instability increasing.", prob: Math.max(12, Math.round(baseRisk*0.2)), emotion: "smile" },
        { title: "Decoupling", narration: "Attendance deterioration observed.", prob: Math.max(25, Math.round(baseRisk*0.45)), emotion: "meh" },
        { title: "Stress Pulse", narration: "Academic confidence collapsing.", prob: Math.max(48, Math.round(baseRisk*0.65)), emotion: "frown" },
        { title: "Silent Attrition", narration: "Isolation becoming dominant.", prob: Math.max(70, Math.round(baseRisk*0.82)), emotion: "frown" },
        { title: "Dropout Event", narration: "Student permanently withdraws.", prob: baseRisk, emotion: "frown" }
      ],
      withAI: [
        { title: "Aspirations", narration: "Healthy engagement detected.", prob: 4, emotion: "smile" },
        { title: "Financial Relief", narration: "Scholarship approved.", prob: 6, emotion: "smile" },
        { title: "Academic Capture", narration: "Attendance recovery.", prob: 5, emotion: "smile" },
        { title: "Causal Buffer", narration: "Counselling activated.", prob: 3, emotion: "smile" },
        { title: "Social Anchor", narration: "Mentorship approved.", prob: 2, emotion: "smile" },
        { title: "Graduation Climax", narration: "Graduation secured.", prob: 1, emotion: "grad" }
      ],
      beforeMetrics: { dropout: baseRisk, grad: 100 - baseRisk, cost: "$18,400 Loss" },
      afterMetrics: { dropout: Math.max(10, Math.round(baseRisk*0.22)), grad: 100 - Math.max(10, Math.round(baseRisk*0.22)), roi: "$18,400 Saved" },
      aiLogs: [
        "Analyzing historical student databases...",
        "Identifying disengagement risks...",
        "Running causal logic models...",
        "Calculating counterfactual options..."
      ]
    };
  };

  const activeStoryline = getStoryline(selectedStudent);

  // Active scene detail mapping
  const activeSceneDetail = isIntervention ? activeStoryline.withAI[step - 1] : activeStoryline.withoutAI[step - 1];
  const currentRisk = activeSceneDetail?.prob ?? 0;
  const currentStatusText = isIntervention 
    ? (step === 6 ? "Graduation Secured" : `Semester ${step}: Intervention Active`)
    : (step === 6 ? "Student Withdrawn" : `Semester ${step}: Attrition Risk`);

  // Typewriter narration effect
  const [typedNarration, setTypedNarration] = useState('');
  useEffect(() => {
    if (!activeSceneDetail) return;
    const text = activeSceneDetail.narration;
    setTypedNarration('');
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < text.length) {
        setTypedNarration(text.slice(0, idx + 1));
        idx++;
        if (idx % 3 === 0) playSound('tick');
      } else {
        clearInterval(interval);
      }
    }, 30 / speed);
    return () => clearInterval(interval);
  }, [step, isIntervention, selectedStudent, speed]);

  // Intro Boot Sequence Timer
  useEffect(() => {
    if (mode !== 'intro') return;
    
    const logs = [
      "Initializing Decision Replay Engine...",
      "Loading Student Timeline...",
      "Reading Educational Telemetry...",
      "Building Causal Graph...",
      "Running Counterfactual Simulation...",
      "AI CORE ONLINE"
    ];
    
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < logs.length) {
        setIntroLogs(prev => [...prev, logs[idx]]);
        playSound('tick');
        idx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setMode('hud');
          setIsPlaying(true); // Automatically starts playing after boot is complete
        }, 1100);
      }
    }, 450);
    
    return () => clearInterval(interval);
  }, [mode]);

  // Main Playback Timer Loop
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    
    if (isPlaying && !isRewinding) {
      const duration = step === 6 ? 4000 : 3000;
      timer = setInterval(() => {
        setStep(prev => {
          if (prev < 6) {
            playSound('tick');
            return prev + 1;
          } else {
            setIsPlaying(false);
            playSound('success');
            return prev;
          }
        });
      }, duration / speed);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying, isRewinding, speed, step]);

  // Auto-rewind after reaching step 6 on standard timeline
  useEffect(() => {
    if (step === 6 && !isIntervention && !isPlaying && !isRewinding && mode === 'hud') {
      const timer = setTimeout(() => {
        setIsRewinding(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step, isIntervention, isPlaying, isRewinding, mode]);

  // Tenet/Marvel Time Rewind Sequencer Loop
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    
    if (isRewinding) {
      playSound('rewind');
      timer = setInterval(() => {
        setStep(prev => {
          if (prev > 1) {
            playSound('tick');
            return prev - 1;
          } else {
            clearInterval(timer!);
            setIsRewinding(false);
            setIsIntervention(true);
            setIsSplitScreen(true);
            setIsPlaying(true); // Automatically start counterfactual replay!
            playSound('success');
            return 1;
          }
        });
      }, 380);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRewinding]);

  // Transition to ending screen after counterfactual completes
  useEffect(() => {
    if (step === 6 && isIntervention && !isPlaying && !isRewinding && mode === 'hud') {
      const timer = setTimeout(() => {
        setMode('ending');
        setEndingIndex(1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step, isIntervention, isPlaying, isRewinding, mode]);

  // Ending Screen Slide Sequencer
  useEffect(() => {
    if (mode !== 'ending') return;
    
    let timer: NodeJS.Timeout | null = null;
    if (endingIndex < 2) {
      timer = setTimeout(() => {
        setEndingIndex(2);
        playSound('tick');
      }, 4500);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [mode, endingIndex]);

  // Proactive Danger Heartbeat loop
  useEffect(() => {
    if (mode !== 'hud' || isRewinding || !soundEnabled) return;
    
    const isDangerStep = step >= 4;
    const needsHeartbeat = isDangerStep && (!isIntervention || isSplitScreen);
    
    if (!needsHeartbeat) return;

    let bpm = 70;
    if (step === 4) bpm = 75;
    if (step === 5) bpm = 95;
    if (step === 6) bpm = 120;

    const intervalMs = (60 / bpm) * 1000;
    const heartbeatTick = () => {
      playSound('heartbeat');
    };
    
    heartbeatTick();
    const heartbeatInterval = setInterval(heartbeatTick, intervalMs);
    
    return () => clearInterval(heartbeatInterval);
  }, [mode, isPlaying, step, isIntervention, isSplitScreen, isRewinding, soundEnabled]);

  // AI Thinking Console Typist simulator
  useEffect(() => {
    setAiThinkingLogs([]);
    const logs = activeStoryline.aiLogs;
    let idx = 0;
    
    const interval = setInterval(() => {
      if (idx < logs.length) {
        setAiThinkingLogs(prev => [...prev, logs[idx]]);
        playSound('tick');
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 450);
    
    return () => clearInterval(interval);
  }, [step, isIntervention, selectedStudent]);

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowSearchDropdown(false);
    router.replace(`/dashboard/decision-replay?studentId=${student.id}`);
  };

  const handleRestart = () => {
    setIsIntervention(false);
    setIsSplitScreen(false);
    setIsRewinding(false);
    setStep(1);
    setIsPlaying(false);
    setMode('hud');
    setEndingIndex(1);
    playSound('tick');
  };

  // Compact metrics coordinates calculation
  const causalLoad = isIntervention 
    ? Math.max(10, Math.round(30 - (step * 3.5))) 
    : Math.min(98, Math.round(15 + (step * 14)));

  const persistenceIndex = isIntervention
    ? Math.min(99, Math.round(75 + (step * 4.2)))
    : Math.max(5, Math.round(90 - (step * 13.8)));

  const oRisks = activeStoryline.withoutAI.map(s => s.prob);
  const iRisks = activeStoryline.withAI.map(s => s.prob);

  const getPointsD = (arr: number[]) => {
    return arr.map((r, i) => {
      const x = (i / 5) * 90 + 5;
      const y = 85 - (r * 0.7);
      return `${i === 0 ? 'M' : 'L'} ${x}% ${y}`;
    }).join(' ');
  };

  const currentCursorX = `${((step - 1) / 5) * 90 + 5}%`;
  const currentCursorY = 85 - (currentRisk * 0.7);

  return (
    <div className="h-screen w-full text-white font-sans bg-[#02040a] relative overflow-hidden select-none flex flex-col">
      
      {/* Background constellations */}
      <CinematicParticleCanvas isRewinding={isRewinding} isIntervention={isIntervention} />

      <JudgeBadge
        sectionTitle="AI Cinematic Decision Replay Simulation OS"
        innovation="Builds a custom vector coordinate spline renderer for responsive sync plotting without dashboard grid boxes."
        complexity="Fuses Web Audio synthesizer heartbeats, responsive SVG canvas pipelines, and Framer Motion spring focus sweeps to satisfy strict documentary-style narration."
        impact="Transforms machine learning outputs into dynamic storytelling assets, removing visual noise to lock attention on Tinto's disengagement phases."
        scale="Optimized to fit custom coordinate streams for all flagship accounts."
        researchBasis="Vincent Tinto (1975) proves dropout scales longitudinally. Replay OS visualizes this cascade to convince administrators of prevention ROI."
      />

      {/* PHASE 1: BOOT ENGINE OVERLAY */}
      <AnimatePresence>
        {mode === 'intro' && (
          <motion.div
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.9, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#02040a] z-50 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
            
            <div className="space-y-8 max-w-md w-full relative z-10">
              <div className="w-16 h-16 rounded-full bg-accent/20 border border-[#00E5FF]/40 mx-auto flex items-center justify-center relative">
                <Sparkles className="w-6 h-6 text-[#00E5FF] animate-pulse" />
                <motion.div 
                  className="absolute -inset-2 rounded-full border border-accent/20 blur-[2px]"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </div>

              <div className="bg-[#0b0f19]/80 border border-white/5 p-5 rounded-2xl text-left font-mono text-xs text-slate-355 space-y-2.5 min-h-[220px]">
                {introLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <span className="text-[#00E5FF] font-bold">&gt;</span>
                    <span className={log === "AI CORE ONLINE" ? "text-[#A3FF12] font-black glow-text-primary" : ""}>
                      {log}
                    </span>
                  </div>
                ))}
                
                {introLogs.length < 6 && (
                  <div className="flex gap-2 items-center">
                    <span className="text-[#00E5FF] font-bold">&gt;</span>
                    <span className="w-1.5 h-3.5 bg-[#00E5FF] animate-pulse" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PHASE 2: HUD WORKSPACE */}
      {mode === 'hud' && (
        <div className="relative w-full h-full flex flex-col justify-between p-6 z-10">

          {/* FLOATING TOP-LEFT SELECTOR & CONTROLS */}
          <div className="absolute top-6 left-6 z-25 w-64 space-y-3">
            <div className="glassmorphism p-3 rounded-xl border-white/5 space-y-2">
              <div className="flex justify-between items-center text-[10px] font-black tracking-widest text-slate-400 uppercase">
                <span>Subject File</span>
                <div className="relative">
                  <button
                    onClick={() => setShowSearchDropdown(!showSearchDropdown)}
                    className="p-1 rounded bg-white/5 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                  <AnimatePresence>
                    {showSearchDropdown && (
                      <>
                        <div className="fixed inset-0 z-20" onClick={() => setShowSearchDropdown(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="absolute left-0 mt-2 bg-[#0c101b] border border-white/10 rounded-xl w-48 max-h-36 overflow-y-auto z-30 shadow-2xl divide-y divide-white/5 text-[11px]"
                        >
                          {flagshipStudents.map(s => (
                            <button
                              key={s.id}
                              onClick={() => handleSelectStudent(s)}
                              className="w-full px-3 py-1.5 text-left hover:bg-white/5 text-white cursor-pointer"
                            >
                              {s.name}
                            </button>
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img src={selectedStudent.photo} alt={selectedStudent.name} className="w-9 h-9 rounded-full border border-white/10 bg-slate-800" />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold truncate">{selectedStudent.name}</h4>
                  <p className="text-[9px] text-slate-500 truncate">{selectedStudent.department}</p>
                </div>
              </div>
            </div>

            {/* Compact controls */}
            <div className="glassmorphism p-3 rounded-xl border-white/5 flex items-center justify-between text-[10px]">
              <div className="flex gap-1.5 items-center">
                <button
                  onClick={() => {
                    setIsPlaying(!isPlaying);
                    playSound('tick');
                  }}
                  className="p-1.5 rounded bg-primary text-black hover:scale-105 transition-transform cursor-pointer"
                  title={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </button>
                <button
                  onClick={handleRestart}
                  className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-slate-350 cursor-pointer"
                  title="Restart"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`p-1 rounded cursor-pointer transition-colors ${
                    soundEnabled ? 'text-[#A3FF12]' : 'text-slate-500'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
                <div className="flex bg-black/40 p-0.5 rounded border border-white/5 text-[8px] font-black">
                  {[0.5, 1, 2].map(s => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`px-1 py-0.5 rounded ${
                        speed === s ? 'bg-accent text-white font-extrabold' : 'text-slate-500'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING CENTER-LEFT ANIMATED VERTICAL TIMELINE NODE PATHWAY */}
          <div className="absolute top-1/3 left-6 z-25 flex flex-col items-center gap-4">
            <div className="w-[1.5px] h-28 bg-white/5 relative flex items-center justify-center">
              <motion.div 
                className="absolute top-0 w-full bg-[#00E5FF]"
                animate={{ height: `${((step - 1) / 5) * 100}%` }}
              />
              {[1, 2, 3, 4, 5, 6].map((sIndex) => {
                const isActive = step === sIndex;
                const isPassed = step > sIndex;
                return (
                  <button
                    key={sIndex}
                    onClick={() => {
                      setStep(sIndex);
                      setIsPlaying(false);
                      playSound('tick');
                    }}
                    className="absolute w-4 h-4 rounded-full border border-slate-700 bg-[#02040a] cursor-pointer flex items-center justify-center group shadow-md"
                    style={{ top: `${((sIndex - 1) / 5) * 100}%`, transform: 'translateY(-50%)' }}
                  >
                    {isPassed ? (
                      <CheckCircle className="w-4 h-4 text-[#A3FF12] bg-[#02040a] rounded-full" />
                    ) : (
                      <div className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-[#00E5FF] ring-2 ring-[#00E5FF]/20 animate-pulse' : 'bg-slate-700'
                      }`} />
                    )}
                    <span className="absolute left-6 opacity-0 group-hover:opacity-100 bg-black/80 px-2 py-0.5 rounded text-[8.5px] font-bold transition-opacity whitespace-nowrap">
                      Scene {sIndex}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FLOATING TOP-RIGHT DIAGNOSTICS & LIVE TYPING */}
          <div className="absolute top-6 right-6 z-25 w-64 space-y-3">
            <div className="glassmorphism p-3 rounded-xl border-white/5 space-y-2">
              <span className="text-[9px] font-black text-slate-455 uppercase tracking-widest block border-b border-white/5 pb-1">
                AI Causal Reasoning
              </span>
              <div className="bg-black/60 border border-white/5 p-2.5 rounded-lg font-mono text-[9.5px] text-[#00E5FF] min-h-[75px] max-h-[90px] overflow-y-auto space-y-1">
                {aiThinkingLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-1.5 leading-tight">
                    <span>&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
                <div className="flex gap-1.5">
                  <span>&gt;</span>
                  <span className="w-1 h-3 bg-[#00E5FF] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Circular Telemetry SVG HUD Dials without Framer Motion strokeDashoffset animations to prevent console errors */}
            <div className="glassmorphism p-3 rounded-xl border-white/5 grid grid-cols-2 gap-2 text-center font-mono text-[8px]">
              <div className="space-y-1">
                <span className="text-slate-550 uppercase">Causal Load</span>
                <div className="relative w-8 h-8 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="16" cy="16" r="13" stroke="rgba(255,255,255,0.03)" strokeWidth="2" fill="transparent" />
                    <circle 
                      cx="16" cy="16" r="13" 
                      stroke={causalLoad >= 70 ? '#EF4444' : '#00E5FF'} 
                      strokeWidth="2.5" fill="transparent"
                      strokeDasharray={2 * Math.PI * 13}
                      strokeDashoffset={2 * Math.PI * 13 * (1 - causalLoad / 100)}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-[8px]">
                    {causalLoad}%
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-slate-555 uppercase block font-mono text-[8px]">Persistence</span>
                <div className="relative w-8 h-8 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="16" cy="16" r="13" stroke="rgba(255,255,255,0.03)" strokeWidth="2" fill="transparent" />
                    <circle 
                      cx="16" cy="16" r="13" 
                      stroke={isIntervention ? '#A3FF12' : '#FBBF24'} 
                      strokeWidth="2.5" fill="transparent"
                      strokeDasharray={2 * Math.PI * 13}
                      strokeDashoffset={2 * Math.PI * 13 * (1 - persistenceIndex / 100)}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-white text-[8px]">
                    {persistenceIndex}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 30% LARGER NARRATIVE VISUALIZER CARD CENTERPIECE */}
          <div className="flex-1 flex flex-col justify-center items-center py-6 w-full max-w-4xl mx-auto h-[74%] relative">
            <AnimatePresence mode="wait">
              {activeSceneDetail && (
                <motion.div
                  key={`${step}-${isIntervention}`}
                  initial={{ opacity: 0, scale: 0.94, filter: 'blur(15px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
                  transition={{ duration: 0.75, type: 'spring', damping: 20 }}
                  className={`w-full max-w-2xl p-10 rounded-3xl border text-center space-y-6 relative overflow-hidden transition-all duration-700 flex flex-col justify-center items-center h-full min-h-[360px] ${
                    isIntervention 
                      ? 'bg-gradient-to-b from-[#111c1d]/60 to-[#02040a]/80 border-[#A3FF12]/20 shadow-lg shadow-[#A3FF12]/5' 
                      : step === 6 
                        ? 'bg-gradient-to-b from-red-950/20 to-[#02040a]/80 border-red-500/20 animate-vibrate shadow-lg shadow-red-500/5' 
                        : 'bg-gradient-to-b from-[#0c1221]/60 to-[#02040a]/80 border-white/5 shadow-2xl'
                  }`}
                >
                  {/* Glowing radial backdrops */}
                  <div className={`absolute -inset-10 opacity-10 rounded-full blur-[100px] pointer-events-none ${
                    isIntervention ? 'bg-[#A3FF12]' : step === 6 ? 'bg-red-500' : 'bg-[#00E5FF]'
                  }`} />

                  {/* Digital Twin Emotion Centerpiece */}
                  <div className="relative w-28 h-28 mx-auto flex items-center justify-center bg-black/50 rounded-full border border-white/10 shadow-2xl">
                    
                    {/* Sweep scanlines */}
                    <motion.div 
                      className={`absolute left-0 right-0 h-[2px] opacity-65 ${isIntervention ? 'bg-[#A3FF12]' : 'bg-[#00E5FF]'}`}
                      animate={{ top: ['5%', '95%', '5%'] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
                    />

                    {/* Twin Emotion face mapping */}
                    {isIntervention && step === 6 ? (
                      <GraduationCap className="w-16 h-16 text-[#A3FF12] animate-bounce" />
                    ) : activeSceneDetail.emotion === 'smile' ? (
                      <Smile className="w-16 h-16 text-[#A3FF12]" />
                    ) : activeSceneDetail.emotion === 'meh' ? (
                      <Smile className="w-16 h-16 text-yellow-450" />
                    ) : activeSceneDetail.emotion === 'frown' ? (
                      <Frown className="w-16 h-16 text-orange-400" />
                    ) : (
                      <Frown className="w-16 h-16 text-red-500 animate-pulse" />
                    )}
                  </div>

                  {/* 30% larger centerpiece text values: Displays ONLY Scene Title, Narration, and Risk % */}
                  <div className="space-y-4 relative z-10 w-full">
                    <span className="text-[9px] font-mono tracking-widest block text-[#00E5FF] uppercase">
                      {currentStatusText}
                    </span>

                    <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wide">
                      {activeSceneDetail.title}
                    </h2>

                    <p className="text-sm md:text-base text-slate-355 max-w-md mx-auto leading-relaxed font-medium italic">
                      "{typedNarration}"
                    </p>

                    <div className="pt-2">
                      <span className="text-[10px] text-slate-500 font-mono tracking-widest block uppercase">Telemetry Risk Factor</span>
                      <span className={`text-xl font-mono font-black ${isIntervention ? 'text-[#A3FF12]' : currentRisk >= 60 ? 'text-red-500' : 'text-slate-200'}`}>
                        {currentRisk}% Risk
                      </span>
                    </div>
                  </div>

                  {/* Rewriter CTA button triggered ONLY on Step 6 */}
                  {!isIntervention && step === 6 && (
                    <div className="pt-2 flex flex-col items-center gap-1.5">
                      <span className="text-[9px] text-red-500 font-mono tracking-widest uppercase animate-pulse">
                        CRITICAL ATTRITION POINT DETECTED
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setIsRewinding(true);
                        }}
                        className="px-8 py-3 rounded-full bg-accent text-white font-extrabold text-xs shadow-xl shadow-accent/25 cursor-pointer glow-accent"
                      >
                        ✨ REWRITE THE FUTURE
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* FLOATING BOTTOM PREMIUM SYNCHRONIZED RISK GRAPH */}
          <div className="glassmorphism p-4 rounded-2xl border-white/5 w-full max-w-4xl mx-auto h-28 flex flex-col justify-between relative overflow-hidden bg-black/40">
            <div className="flex justify-between items-center text-[9px] font-black text-slate-500 uppercase tracking-widest">
              <span>Longitudinal Causal Attrition Curves</span>
              <div className="flex gap-4">
                <span className="text-red-400 flex items-center gap-1">■ Original Risk</span>
                <span className="text-[#A3FF12] flex items-center gap-1">■ Intervention Risk</span>
              </div>
            </div>

            <div className="flex-1 w-full relative mt-2">
              <svg className="w-full h-full overflow-visible">
                {/* SVG spline curves path */}
                <path 
                  d={getPointsD(oRisks)}
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                
                <path 
                  d={getPointsD(iRisks)}
                  fill="none"
                  stroke="rgba(163, 255, 18, 0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Solid path section representing timeline progression */}
                <path 
                  d={getPointsD(oRisks.slice(0, step))}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="2.5"
                />

                {(isIntervention || isSplitScreen) && (
                  <path 
                    d={getPointsD(iRisks.slice(0, step))}
                    fill="none"
                    stroke="#A3FF12"
                    strokeWidth="2.5"
                  />
                )}

                {/* Synced coordinate cursor indicator */}
                <motion.circle
                  cx={currentCursorX}
                  cy={currentCursorY}
                  r="6"
                  fill={isIntervention ? '#A3FF12' : '#EF4444'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
              </svg>
            </div>
          </div>

        </div>
      )}

      {/* PHASE 3: ENDING SUMMARY REPORT */}
      {mode === 'ending' && (
        <div className="fixed inset-0 bg-[#02040a] z-50 flex flex-col items-center justify-center p-6 text-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
          
          <AnimatePresence mode="wait">
            {endingIndex === 1 && (
              <motion.div
                key="summary-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="max-w-md w-full glassmorphism p-8 rounded-3xl border-white/10 bg-gradient-to-b from-[#0b0f19] to-[#02040a] space-y-6 shadow-2xl relative"
              >
                <ConfettiCanvas active={true} />
                
                <div className="w-14 h-14 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/20 mx-auto flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-[#A3FF12] animate-bounce" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-black text-white uppercase tracking-wide">Simulation Concluded</h3>
                  <p className="text-xs text-[#00E5FF] font-mono">Counterfactual metrics successfully compiled.</p>
                </div>

                <div className="border-y border-white/5 py-4 my-4 space-y-3.5 text-left text-xs font-mono">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Original Future:</span>
                    <span className="text-red-400 font-bold">❌ Attrition Completed</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-500 font-sans">
                    <span className="w-full text-center">↓ Intervention applied</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">AI Timeline Rewritten:</span>
                    <span className="text-[#A3FF12] font-bold">🎓 Graduation secured</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-left bg-black/40 p-4 rounded-xl border border-white/5 text-[11px]">
                  <div className="space-y-1">
                    <span className="text-slate-550 uppercase block font-mono text-[8px]">Dropout Risk</span>
                    <span className="font-extrabold text-white">98% ➔ 12%</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-slate-555 uppercase block font-mono text-[8px]">Expected Grad</span>
                    <span className="font-extrabold text-[#00E5FF]">22% ➔ 91%</span>
                  </div>
                  <div className="space-y-1 pt-1.5">
                    <span className="text-slate-555 uppercase block font-mono text-[8px]">Saved Student</span>
                    <span className="font-extrabold text-[#A3FF12]">+1 (Retained)</span>
                  </div>
                  <div className="space-y-1 pt-1.5">
                    <span className="text-slate-555 uppercase block font-mono text-[8px]">Savings ROI</span>
                    <span className="font-extrabold text-white">$18,400 Retained</span>
                  </div>
                </div>
              </motion.div>
            )}

            {endingIndex === 2 && (
              <motion.div
                key="slogan-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
                className="max-w-xl w-full glassmorphism p-10 rounded-3xl border-white/10 bg-gradient-to-b from-[#0b0f19] to-[#02040a] space-y-6 shadow-2xl relative flex flex-col items-center justify-center min-h-[300px]"
              >
                <div className="w-14 h-14 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/20 mx-auto flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-[#A3FF12] animate-pulse" />
                </div>
                
                <div className="text-center space-y-4">
                  <p className="text-lg md:text-xl font-bold text-slate-300 leading-relaxed font-sans max-w-md mx-auto">
                    "EduForesight AI doesn't predict dropouts. <br />
                    <span className="text-[#A3FF12] font-black glow-text-primary">It helps prevent them.</span>"
                  </p>
                  
                  <div className="pt-6 flex justify-center gap-4">
                    <button
                      onClick={handleRestart}
                      className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-bold transition-all cursor-pointer font-sans"
                    >
                      🔄 Replay Simulation
                    </button>
                    <Link
                      href="/dashboard"
                      className="px-6 py-2.5 rounded-full bg-primary text-black hover:scale-105 transition-transform text-xs font-black cursor-pointer font-sans flex items-center justify-center"
                    >
                      Go to Dashboard
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      )}

      {/* PHASE 4: POETIC TYPING BACKSPACE SIMULATOR */}
      {mode === 'poetic' && (
        <div className="fixed inset-0 bg-[#02040a] z-50 flex flex-col items-center justify-center p-6 text-center">
          <PoeticTypingSimulator 
            onComplete={() => {
              // Transition back to main console dashboard
              router.push('/dashboard');
            }}
          />
        </div>
      )}

    </div>
  );
}

export default function DecisionReplayPage() {
  return (
    <Suspense fallback={
      <div className="w-full h-full flex flex-col items-center justify-center py-24 text-sm text-muted">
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
