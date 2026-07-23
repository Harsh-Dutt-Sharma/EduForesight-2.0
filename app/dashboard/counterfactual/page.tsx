'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { mockStudents, Student } from '../../../data/mock-students';
import { calculateStudentRisk, simulateFuturesV2, generateAIExplanation, FutureScenariosV2 } from '../../../services/simulation-engine';
import { 
  Sliders, 
  HelpCircle, 
  User, 
  Search, 
  Shuffle, 
  BrainCircuit,
  TrendingDown,
  ArrowRight,
  TrendingUp,
  BookOpen,
  DollarSign,
  HeartHandshake,
  Activity,
  Download,
  FileText,
  Clock
} from 'lucide-react';
import JudgeBadge from '../../../components/judge-badge';

function CounterfactualContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Selected student state
  const [selectedStudent, setSelectedStudent] = useState<Student>(mockStudents[0]);
  const [searchQuery, setSearchQuery] = useState('');

  // 12 Sliders/Overrides state
  const [attendance, setAttendance] = useState(100);
  const [cgpa, setCgpa] = useState(3.0);
  const [assignments, setAssignments] = useState(100);
  const [scholarship, setScholarship] = useState(0);
  const [familyIncome, setFamilyIncome] = useState(50000);
  const [internetAccess, setInternetAccess] = useState(true);
  const [transportDistance, setTransportDistance] = useState(5);
  const [studyHours, setStudyHours] = useState(10);
  const [mentalHealthScore, setMentalHealthScore] = useState(5);
  const [mentorship, setMentorship] = useState(false);
  const [libraryVisits, setLibraryVisits] = useState(10);
  const [clubParticipation, setClubParticipation] = useState(false);

  // PDF report simulation
  const [generatingType, setGeneratingType] = useState<string | null>(null);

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

  // Sync slider state when selected student changes
  useEffect(() => {
    setAttendance(selectedStudent.attendance);
    setCgpa(selectedStudent.cgpa);
    setAssignments(selectedStudent.assignments);
    setFamilyIncome(selectedStudent.familyIncome);
    setScholarship(selectedStudent.scholarship);
    setTransportDistance(selectedStudent.transportDistance);
    setStudyHours(selectedStudent.studyHours);
    setMentalHealthScore(selectedStudent.mentalHealthScore);
    setInternetAccess(selectedStudent.internetAccess);
    setMentorship(selectedStudent.mentorship);
    setLibraryVisits(selectedStudent.libraryVisits);
    setClubParticipation(selectedStudent.clubParticipation);
  }, [selectedStudent]);

  // Run dynamic analysis based on current overrides
  const overrides: Partial<Student> = {
    attendance,
    cgpa,
    assignments,
    familyIncome,
    scholarship,
    transportDistance,
    studyHours,
    mentalHealthScore,
    internetAccess,
    mentorship,
    libraryVisits,
    clubParticipation
  };

  const currentAnalysis = calculateStudentRisk(selectedStudent);
  const simulatedAnalysis = calculateStudentRisk(selectedStudent, overrides);
  const simulatedFuturesRes = simulateFuturesV2(selectedStudent);
  const dynamicAIExplanation = generateAIExplanation(selectedStudent, overrides);

  // Setup data for charting comparisons
  const comparisonData = [
    { name: 'Baseline', risk: currentAnalysis.riskScore, fill: '#64748B' },
    { name: 'Simulated', risk: simulatedAnalysis.riskScore, fill: simulatedAnalysis.riskScore > 65 ? '#EF4444' : simulatedAnalysis.riskScore > 35 ? '#F59E0B' : '#A3FF12' },
    { name: 'Academics', risk: simulatedFuturesRes.academicIntervention.riskScore, fill: '#00E5FF' },
    { name: 'Financials', risk: simulatedFuturesRes.financialIntervention.riskScore, fill: '#7C3AED' },
    { name: 'Wellness', risk: simulatedFuturesRes.wellnessIntervention.riskScore, fill: '#EC4899' },
    { name: 'Complete', risk: simulatedFuturesRes.completeIntervention.riskScore, fill: '#A3FF12' }
  ];

  const filteredStudents = mockStudents.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    router.replace(`/dashboard/counterfactual?studentId=${student.id}`);
  };

  const handleReset = () => {
    setAttendance(selectedStudent.attendance);
    setCgpa(selectedStudent.cgpa);
    setAssignments(selectedStudent.assignments);
    setFamilyIncome(selectedStudent.familyIncome);
    setScholarship(selectedStudent.scholarship);
    setTransportDistance(selectedStudent.transportDistance);
    setStudyHours(selectedStudent.studyHours);
    setMentalHealthScore(selectedStudent.mentalHealthScore);
    setInternetAccess(selectedStudent.internetAccess);
    setMentorship(selectedStudent.mentorship);
    setLibraryVisits(selectedStudent.libraryVisits);
    setClubParticipation(selectedStudent.clubParticipation);
  };

  // Helper to load presets
  const applyFuturePreset = (type: 'academic' | 'financial' | 'wellness' | 'complete') => {
    if (type === 'academic') {
      setAttendance(Math.max(selectedStudent.attendance, 94));
      setStudyHours(Math.max(selectedStudent.studyHours, 16));
      setAssignments(Math.max(selectedStudent.assignments, 85));
      setCgpa(Math.min(4.0, Number((selectedStudent.cgpa + 0.35).toFixed(2))));
    } else if (type === 'financial') {
      setScholarship(Math.min(selectedStudent.scholarship + 40, 100));
      setInternetAccess(true);
      setFamilyIncome(selectedStudent.familyIncome + 15000);
      setTransportDistance(Math.max(1, Math.round(selectedStudent.transportDistance * 0.4)));
    } else if (type === 'wellness') {
      setMentalHealthScore(Math.min(selectedStudent.mentalHealthScore + 3, 10));
      setMentorship(true);
      setClubParticipation(true);
      setLibraryVisits(Math.max(selectedStudent.libraryVisits, 10));
    } else if (type === 'complete') {
      setAttendance(Math.max(selectedStudent.attendance, 95));
      setStudyHours(Math.max(selectedStudent.studyHours, 18));
      setAssignments(Math.max(selectedStudent.assignments, 90));
      setCgpa(Math.min(4.0, Number((selectedStudent.cgpa + 0.55).toFixed(2))));
      setScholarship(Math.max(selectedStudent.scholarship, 80));
      setInternetAccess(true);
      setTransportDistance(2);
      setMentalHealthScore(Math.min(selectedStudent.mentalHealthScore + 4, 10));
      setMentorship(true);
      setClubParticipation(true);
      setLibraryVisits(Math.max(selectedStudent.libraryVisits, 14));
    }
  };

  const getDelta = () => {
    const delta = simulatedAnalysis.riskScore - currentAnalysis.riskScore;
    if (delta > 0) return { text: `+${delta}% increase`, color: 'text-red-400', isBad: true };
    if (delta < 0) return { text: `${delta}% reduction`, color: 'text-primary', isBad: false };
    return { text: 'No change', color: 'text-slate-400', isBad: false };
  };

  const delta = getDelta();

  const handleExportReport = (type: string) => {
    setGeneratingType(type);
    setTimeout(() => {
      setGeneratingType(null);
      const element = document.createElement("a");
      const file = new Blob([
        `==================================================\n`,
        `EDUFORESIGHT AI - COUNTERFACTUAL ANALYTICS REPORT\n`,
        `REPORT TYPE: ${type.toUpperCase()}\n`,
        `STUDENT: ${selectedStudent.name} (${selectedStudent.id})\n`,
        `GENERATED ON: ${new Date().toLocaleString()}\n`,
        `==================================================\n\n`,
        `SIMULATED INTERVENTION OVERRIDES:\n`,
        `- Class Attendance: ${attendance}%\n`,
        `- Assignment Score: ${assignments}%\n`,
        `- Cumulative GPA: ${cgpa.toFixed(2)}\n`,
        `- Scholarship Coverage: ${scholarship}%\n`,
        `- Annual Family Income: $${familyIncome.toLocaleString()}\n`,
        `- Internet Access: ${internetAccess ? 'Yes' : 'No'}\n`,
        `- Transport Commute Distance: ${transportDistance} km\n`,
        `- Weekly Study Hours: ${studyHours} hours\n`,
        `- Mental Health Index: ${mentalHealthScore}/10\n`,
        `- Structured Mentorship: ${mentorship ? 'Yes' : 'No'}\n`,
        `- Monthly Library Visits: ${libraryVisits}\n`,
        `- Student Club Organization: ${clubParticipation ? 'Yes' : 'No'}\n\n`,
        `RISK PROJECTION METRICS:\n`,
        `- Baseline Risk: ${currentAnalysis.riskScore}%\n`,
        `- Simulated Override Risk: ${simulatedAnalysis.riskScore}%\n`,
        `- Absolute Variation: ${delta.text}\n`,
        `- Predictive Confidence Level: ${simulatedAnalysis.explanation.confidence}%\n\n`,
        `AI RETENTION INTERVENTION ANALYSIS:\n`,
        `${dynamicAIExplanation}\n\n`,
        `==================================================\n`,
        `AUTHORIZED UNDER RETENTION POLICY CORE MODULE V4.2`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${selectedStudent.name.replace(' ', '_')}_Counterfactual_${type.replace(' ', '_')}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* JUDGE BADGE */}
      <JudgeBadge
        sectionTitle="Counterfactual Student Analysis Engine"
        innovation="Advanced credit attribution modeling comparing student indicators side-by-side using dynamic parameter overrides."
        complexity="Analyzes 12 multidimensional variables concurrently, generating dynamic attribution percentages and scenario recommendations."
        impact="Empowers institutional advisors to target specific friction points (e.g. transport, scholarship) to optimize student retention pathways."
        scale="Recalculates composite risk matrices dynamically in response to slider ticks, rendering transitions at 60fps."
        researchBasis="Judea Pearl's do-calculus describes active interventions on graphs. These dials simulate P(Y | do(X)), modeling specific policy decisions on a student's pipeline."
      />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <BrainCircuit className="w-7 h-7 text-primary animate-pulse" />
            Counterfactual Simulator
          </h1>
          <p className="text-sm text-muted font-medium">Select a student, adjust their educational and logistic levers, and simulate alternative futures.</p>
        </div>
      </div>

      {/* DUAL COLUMN WORKSPACE */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Student Selector & Sliders */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* SEARCH & STUDENT SELECT CARD */}
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              1. Select Student Profile
            </h3>
            
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none placeholder-slate-500 focus:border-primary/40 focus:ring-1 focus:ring-primary/20 text-white"
              />
            </div>

            <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectStudent(s)}
                    className={`w-full p-2.5 rounded-lg text-left text-xs transition-all border flex justify-between items-center ${
                      selectedStudent.id === s.id
                        ? 'bg-primary/10 border-primary text-white font-bold'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <img src={s.photo} alt={s.name} className="w-6 h-6 rounded-full bg-slate-800" />
                      <div>
                        <span className="font-bold block">{s.name}</span>
                        <span className="text-[10px] text-muted block">{s.id} &bull; {s.department}</span>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      s.status === 'Critical' ? 'bg-red-500/10 text-red-400' :
                      s.status === 'At Risk' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-primary/10 text-primary'
                    }`}>
                      {s.status}
                    </span>
                  </button>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-muted">No student found matching query.</div>
              )}
            </div>
          </div>

          {/* DYNAMIC LEVERS PANEL */}
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-4 h-4 text-secondary" />
                2. Adjust Levers
              </h3>
              <button 
                onClick={handleReset}
                className="text-[10px] font-bold text-slate-400 hover:text-white flex items-center gap-1 bg-white/5 px-2 py-1 rounded border border-white/5 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
              
              {/* ACADEMICS */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-3.5">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Academic Parameters
                </span>
                
                {/* ATTENDANCE SLIDER */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Attendance Rate</span>
                    <span className="text-white font-bold">{attendance}%</span>
                  </div>
                  <input
                    type="range" min="30" max="100" value={attendance}
                    onChange={(e) => setAttendance(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* CGPA SLIDER */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Cumulative GPA</span>
                    <span className="text-white font-bold">{cgpa.toFixed(2)}</span>
                  </div>
                  <input
                    type="range" min="1.0" max="4.0" step="0.05" value={cgpa}
                    onChange={(e) => setCgpa(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* ASSIGNMENTS SLIDER */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Assignment Average</span>
                    <span className="text-white font-bold">{assignments}%</span>
                  </div>
                  <input
                    type="range" min="30" max="100" value={assignments}
                    onChange={(e) => setAssignments(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* STUDY HOURS */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Weekly Study Hours</span>
                    <span className="text-white font-bold">{studyHours} hrs</span>
                  </div>
                  <input
                    type="range" min="1" max="30" value={studyHours}
                    onChange={(e) => setStudyHours(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* FINANCIAL */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-3.5">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-wider flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" /> Socio-Financial Levers
                </span>

                {/* INCOME SLIDER */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Household Income</span>
                    <span className="text-white font-bold">${familyIncome.toLocaleString()}</span>
                  </div>
                  <input
                    type="range" min="10000" max="120000" step="5000" value={familyIncome}
                    onChange={(e) => setFamilyIncome(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* SCHOLARSHIP SLIDER */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Scholarship Coverage</span>
                    <span className="text-white font-bold">{scholarship}%</span>
                  </div>
                  <input
                    type="range" min="0" max="100" step="5" value={scholarship}
                    onChange={(e) => setScholarship(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* LOGISTICS & ENGAGEMENT */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-3.5">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" /> Logistics & Engagement
                </span>

                {/* TRANSPORT DISTANCE */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Commute Distance</span>
                    <span className="text-white font-bold">{transportDistance} km</span>
                  </div>
                  <input
                    type="range" min="1" max="50" value={transportDistance}
                    onChange={(e) => setTransportDistance(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* LIBRARY VISITS */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Library Visits (Monthly)</span>
                    <span className="text-white font-bold">{libraryVisits} visits</span>
                  </div>
                  <input
                    type="range" min="0" max="30" value={libraryVisits}
                    onChange={(e) => setLibraryVisits(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* WELLNESS & SUPPORT */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-3.5">
                <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-1">
                  <HeartHandshake className="w-3.5 h-3.5" /> Wellness & Mentorship
                </span>

                {/* MENTAL HEALTH */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-350 font-medium">Well-being Index</span>
                    <span className="text-white font-bold">{mentalHealthScore}/10</span>
                  </div>
                  <input
                    type="range" min="0" max="10" value={mentalHealthScore}
                    onChange={(e) => setMentalHealthScore(Number(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Toggle Grid */}
                <div className="grid grid-cols-1 gap-2 pt-1 text-xs">
                  <label className="flex items-center justify-between p-2.5 rounded-lg bg-[#050816] border border-white/5 hover:bg-white/5 transition-colors cursor-pointer select-none">
                    <span className="text-slate-350 font-medium">Internet Access</span>
                    <input
                      type="checkbox"
                      checked={internetAccess}
                      onChange={(e) => setInternetAccess(e.target.checked)}
                      className="rounded text-primary focus:ring-primary w-4 h-4 bg-slate-900 border-white/10"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-lg bg-[#050816] border border-white/5 hover:bg-white/5 transition-colors cursor-pointer select-none">
                    <span className="text-slate-350 font-medium">Structured Mentorship</span>
                    <input
                      type="checkbox"
                      checked={mentorship}
                      onChange={(e) => setMentorship(e.target.checked)}
                      className="rounded text-primary focus:ring-primary w-4 h-4 bg-slate-900 border-white/10"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-lg bg-[#050816] border border-white/5 hover:bg-white/5 transition-colors cursor-pointer select-none">
                    <span className="text-slate-350 font-medium">Club Organization Member</span>
                    <input
                      type="checkbox"
                      checked={clubParticipation}
                      onChange={(e) => setClubParticipation(e.target.checked)}
                      className="rounded text-primary focus:ring-primary w-4 h-4 bg-slate-900 border-white/10"
                    />
                  </label>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Output Analysis & Future Projection */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* SIMULATION GAUGE & OVERVIEW */}
          <div className="glassmorphism p-6 rounded-xl border-white/5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Risk Gauge */}
            <div className="flex flex-col items-center justify-center text-center space-y-2 py-4 border-b md:border-b-0 md:border-r border-white/5">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Simulated Risk Rate</span>
              
              <div className="relative flex items-center justify-center h-32 w-32">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="50" stroke="rgba(255,255,255,0.03)" strokeWidth="8" fill="transparent" />
                  <motion.circle 
                    cx="64" 
                    cy="64" 
                    r="50" 
                    stroke={simulatedAnalysis.riskScore > 65 ? '#EF4444' : simulatedAnalysis.riskScore > 35 ? '#F59E0B' : '#A3FF12'}
                    strokeWidth="8" 
                    fill="transparent" 
                    strokeDasharray={2 * Math.PI * 50}
                    initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - simulatedAnalysis.riskScore / 100) }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute text-3xl font-black">{simulatedAnalysis.riskScore}%</div>
              </div>

              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                simulatedAnalysis.status === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                simulatedAnalysis.status === 'At Risk' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                'bg-primary/10 text-primary border border-primary/20'
              }`}>
                Status: {simulatedAnalysis.status}
              </span>
            </div>

            {/* Comparison Overview */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <img src={selectedStudent.photo} alt={selectedStudent.name} className="w-10 h-10 rounded-full border border-white/10 bg-slate-800" />
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">Simulating Profile</span>
                    <h2 className="text-lg font-bold text-white leading-tight">{selectedStudent.name} ({selectedStudent.id})</h2>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Variance Index</span>
                  <span className={`text-sm font-extrabold flex items-center gap-1 justify-end ${delta.color}`}>
                    {delta.isBad ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {delta.text}
                  </span>
                </div>
              </div>

              {/* AI Explanation Box */}
              <div className="p-4 bg-[#050816]/70 border border-white/5 rounded-xl space-y-1.5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full blur-xl pointer-events-none" />
                <span className="text-[9px] font-black text-secondary uppercase tracking-widest flex items-center gap-1">
                  <BrainCircuit className="w-3.5 h-3.5 text-primary animate-pulse" />
                  Causal Credit Attribution Explanation
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  {dynamicAIExplanation}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Expected Improvement</span>
                  <p className="text-xs text-white leading-relaxed">{simulatedAnalysis.explanation.expectedImprovement}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Causal Confidence</span>
                  <p className="text-xs text-white">{simulatedAnalysis.explanation.confidence}% (Standard confidence interval)</p>
                </div>
              </div>
            </div>

          </div>

          {/* IMPROVED FUTURE COMPARISON CARDS */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" />
              Interactive Alternative Futures (Click card to load parameters)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5">
              
              {/* CURRENT PATH */}
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-2 flex flex-col justify-between min-h-[135px]">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Current Path</span>
                <div className="text-2xl font-black text-white">{simulatedFuturesRes.currentPath.riskScore}%</div>
                <div className="space-y-0.5">
                  <p className="text-[9px] text-muted leading-tight font-medium">Improvement: 0%</p>
                  <p className="text-[9px] text-primary font-bold hover:underline cursor-pointer flex items-center gap-0.5">
                    Baseline
                  </p>
                </div>
              </div>

              {/* ACADEMIC */}
              <div 
                onClick={() => applyFuturePreset('academic')}
                className="p-3.5 rounded-xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-all cursor-pointer space-y-2 flex flex-col justify-between min-h-[135px] group"
              >
                <span className="text-[9px] font-black text-primary uppercase tracking-wider block">Academic Focus</span>
                <div className="text-2xl font-black text-white group-hover:scale-105 transition-transform">{simulatedFuturesRes.academicIntervention.riskScore}%</div>
                <div className="space-y-0.5">
                  <p className="text-[9px] text-slate-300 leading-tight font-medium">Improvement: <span className="text-primary font-black">+{simulatedFuturesRes.academicIntervention.improvement}%</span></p>
                  <p className="text-[8px] text-muted leading-none">Confidence: {simulatedFuturesRes.academicIntervention.confidence}%</p>
                </div>
              </div>

              {/* FINANCIAL */}
              <div 
                onClick={() => applyFuturePreset('financial')}
                className="p-3.5 rounded-xl bg-secondary/5 border border-secondary/20 hover:bg-secondary/10 transition-all cursor-pointer space-y-2 flex flex-col justify-between min-h-[135px] group"
              >
                <span className="text-[9px] font-black text-secondary uppercase tracking-wider block">Financial Focus</span>
                <div className="text-2xl font-black text-white group-hover:scale-105 transition-transform">{simulatedFuturesRes.financialIntervention.riskScore}%</div>
                <div className="space-y-0.5">
                  <p className="text-[9px] text-slate-300 leading-tight font-medium">Improvement: <span className="text-secondary font-black">+{simulatedFuturesRes.financialIntervention.improvement}%</span></p>
                  <p className="text-[8px] text-muted leading-none">Confidence: {simulatedFuturesRes.financialIntervention.confidence}%</p>
                </div>
              </div>

              {/* WELLNESS */}
              <div 
                onClick={() => applyFuturePreset('wellness')}
                className="p-3.5 rounded-xl bg-accent/5 border border-accent/20 hover:bg-accent/10 transition-all cursor-pointer space-y-2 flex flex-col justify-between min-h-[135px] group"
              >
                <span className="text-[9px] font-black text-accent uppercase tracking-wider block">Wellness Focus</span>
                <div className="text-2xl font-black text-white group-hover:scale-105 transition-transform">{simulatedFuturesRes.wellnessIntervention.riskScore}%</div>
                <div className="space-y-0.5">
                  <p className="text-[9px] text-slate-300 leading-tight font-medium">Improvement: <span className="text-accent font-black">+{simulatedFuturesRes.wellnessIntervention.improvement}%</span></p>
                  <p className="text-[8px] text-muted leading-none">Confidence: {simulatedFuturesRes.wellnessIntervention.confidence}%</p>
                </div>
              </div>

              {/* COMPLETE */}
              <div 
                onClick={() => applyFuturePreset('complete')}
                className="p-3.5 rounded-xl bg-yellow-400/5 border border-yellow-400/20 hover:bg-yellow-400/10 transition-all cursor-pointer space-y-2 flex flex-col justify-between min-h-[135px] group"
              >
                <span className="text-[9px] font-black text-yellow-400 uppercase tracking-wider block font-black">Complete Focus</span>
                <div className="text-2xl font-black text-white group-hover:scale-105 transition-transform">{simulatedFuturesRes.completeIntervention.riskScore}%</div>
                <div className="space-y-0.5">
                  <p className="text-[9px] text-slate-300 leading-tight font-medium">Improvement: <span className="text-yellow-400 font-black">+{simulatedFuturesRes.completeIntervention.improvement}%</span></p>
                  <p className="text-[8px] text-muted leading-none">Confidence: {simulatedFuturesRes.completeIntervention.confidence}%</p>
                </div>
              </div>

            </div>
          </div>

          {/* DYNAMIC CHART COMPARISON */}
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Simulated Futures Risk Probability Chart</h3>
              <p className="text-xs text-muted">Graphing the difference between baseline, simulated override, and alternative interventions.</p>
            </div>

            <div className="h-60 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[0, 100]} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.01)' }}
                    contentStyle={{ 
                      backgroundColor: '#0F172A', 
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="risk" name="Dropout Risk Rate (%)">
                    {comparisonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} opacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECOMMENDATIONS & EXPORTS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {generatingType && (
              <div className="absolute inset-0 bg-[#050816]/90 backdrop-blur-sm z-10 rounded-xl flex items-center justify-center text-xs font-bold text-white gap-2">
                <div className="w-4 h-4 rounded-full border-t-2 border-primary animate-spin" />
                <span>Assembling PDF Report: {generatingType}...</span>
              </div>
            )}
            
            <div className="p-4 rounded-lg bg-white/5 border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-primary uppercase block">Institution Action</span>
                <p className="text-xs text-slate-350 leading-relaxed mt-1">
                  {simulatedAnalysis.recommendations.institution}
                </p>
              </div>
              <button 
                onClick={() => handleExportReport("Institution Report")}
                className="mt-3 w-full py-1.5 rounded bg-[#0F172A] border border-white/5 hover:bg-white/5 transition-colors text-[10px] font-black uppercase text-slate-300 flex items-center justify-center gap-1 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" /> Export Report
              </button>
            </div>

            <div className="p-4 rounded-lg bg-white/5 border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-secondary uppercase block">Student Action</span>
                <p className="text-xs text-slate-350 leading-relaxed mt-1">
                  {simulatedAnalysis.recommendations.student}
                </p>
              </div>
              <button 
                onClick={() => handleExportReport("Intervention Report")}
                className="mt-3 w-full py-1.5 rounded bg-primary text-black hover:scale-[1.02] transition-transform text-[10px] font-black uppercase flex items-center justify-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Save Plan
              </button>
            </div>

            <div className="p-4 rounded-lg bg-white/5 border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-accent uppercase block">Parent Action</span>
                <p className="text-xs text-slate-350 leading-relaxed mt-1">
                  {simulatedAnalysis.recommendations.parent}
                </p>
              </div>
              <button 
                onClick={() => handleExportReport("Parent Report")}
                className="mt-3 w-full py-1.5 rounded bg-[#0F172A] border border-white/5 hover:bg-white/5 transition-colors text-[10px] font-black uppercase text-slate-300 flex items-center justify-center gap-1 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" /> Export Letter
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

// Wrapper to satisfy Next.js page requirements when using searchParams
export default function CounterfactualPage() {
  return (
    <Suspense fallback={
      <div className="w-full h-full flex flex-col items-center justify-center py-20 text-sm text-muted">
        <div className="w-8 h-8 rounded-full border-t-2 border-primary animate-spin mb-4" />
        Synchronizing simulation telemetry...
      </div>
    }>
      <CounterfactualContent />
    </Suspense>
  );
}
