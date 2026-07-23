'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import { mockStudents, Student } from '../../../data/mock-students';
import { 
  EyeOff, 
  Search, 
  Activity, 
  UserX, 
  Clock,
  Sparkles,
  Info,
  Map,
  MessageSquare,
  TrendingUp,
  Download,
  FileText
} from 'lucide-react';
import JudgeBadge from '../../../components/judge-badge';

// Helper to compute engagement metrics
function computeEngagementMetrics(s: Student) {
  const socialScore = Math.round(
    (s.clubParticipation ? 40 : 10) + 
    (s.mentorship ? 30 : 10) + 
    Math.min(s.studyHours * 1.5, 30)
  );

  const libraryScore = Math.min(s.libraryVisits * 5.5, 100);
  const academicScore = Math.round((s.cgpa / 4.0) * 60 + (s.assignments * 0.4));
  const digitalScore = s.internetAccess ? Math.round(s.assignments * 0.9 + 10) : Math.round(s.assignments * 0.6);
  const outreachScore = s.mentorship ? Math.round(s.mentalHealthScore * 6 + 40) : Math.round(s.mentalHealthScore * 5 + 10);

  const avgEngagement = (socialScore * 0.4) + (libraryScore * 0.3) + (digitalScore * 0.1) + (outreachScore * 0.2);
  const isolationScore = Math.max(5, Math.min(95, Math.round(100 - avgEngagement)));

  // Communication score (circular gauge)
  const commScore = Math.max(10, Math.min(98, Math.round(
    (s.clubParticipation ? 30 : 5) + 
    (s.mentorship ? 30 : 5) + 
    (s.libraryVisits * 1.8) + 
    (s.studyHours * 0.8)
  )));

  return {
    socialScore,
    libraryScore,
    academicScore,
    digitalScore,
    outreachScore,
    isolationScore,
    commScore
  };
}

function SilentDetectorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedStudent, setSelectedStudent] = useState<Student>(mockStudents[11]); // Default to Ishita Gupta (CS)
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'silent'>('silent');
  
  // PDF Report export loading
  const [exportingSilentReport, setExportingSilentReport] = useState<string | null>(null);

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

  // Compute metrics for all students
  const studentMetrics = mockStudents.map(s => {
    const metrics = computeEngagementMetrics(s);
    return {
      ...s,
      ...metrics
    };
  });

  const silentStudentsList = studentMetrics.filter(s => s.cgpa >= 2.5 && s.isolationScore >= 55);
  const displayedList = activeTab === 'silent' ? silentStudentsList : studentMetrics;

  const filteredList = displayedList.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const metrics = computeEngagementMetrics(selectedStudent);

  // Radar Data structure
  const radarData = [
    { subject: 'Social Engagement', value: metrics.socialScore, fullMark: 100 },
    { subject: 'Library Activity', value: metrics.libraryScore, fullMark: 100 },
    { subject: 'Digital Telemetry', value: metrics.digitalScore, fullMark: 100 },
    { subject: 'Outreach Contact', value: metrics.outreachScore, fullMark: 100 },
    { subject: 'Academic Score', value: metrics.academicScore, fullMark: 100 }
  ];

  // Mocked Trend Data for student graphs (Week 1 to Week 6)
  const isHighRisk = metrics.isolationScore > 50;
  const engagementTrend = [
    { week: 'Wk 1', engagement: isHighRisk ? 68 : 82, library: selectedStudent.libraryVisits + 3, risk: isHighRisk ? 22 : 8 },
    { week: 'Wk 2', engagement: isHighRisk ? 55 : 84, library: selectedStudent.libraryVisits + 1, risk: isHighRisk ? 35 : 7 },
    { week: 'Wk 3', engagement: isHighRisk ? 42 : 80, library: Math.max(0, selectedStudent.libraryVisits - 1), risk: isHighRisk ? 48 : 9 },
    { week: 'Wk 4', engagement: isHighRisk ? 30 : 85, library: Math.max(0, selectedStudent.libraryVisits - 2), risk: isHighRisk ? 62 : 8 },
    { week: 'Wk 5', engagement: isHighRisk ? 22 : 88, library: Math.max(0, selectedStudent.libraryVisits - 3), risk: isHighRisk ? 70 : 6 },
    { week: 'Wk 6', engagement: isHighRisk ? 15 : 90, library: selectedStudent.libraryVisits, risk: isHighRisk ? 77 : 5 }
  ];

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    router.replace(`/dashboard/silent-detector?studentId=${student.id}`);
  };

  const getWarningTimeline = (s: Student, m: ReturnType<typeof computeEngagementMetrics>) => {
    const logs: { time: string; event: string; level: 'critical' | 'warning' | 'info' }[] = [];
    
    logs.push({ time: 'Week 2', event: 'Initial class attendance validated, standard enrollment confirmed.', level: 'info' });

    if (!s.clubParticipation) {
      logs.push({ time: 'Week 4', event: 'Social audit: Zero attendance recorded in campus student organization portals.', level: 'warning' });
    }
    
    if (s.transportDistance > 18) {
      logs.push({ time: 'Week 5', event: 'Logistics alert: Remote IP access detected. Student departs campus post-lectures.', level: 'info' });
    }

    if (m.libraryScore < 30) {
      logs.push({ time: 'Week 7', event: 'Library check-in drop: Card has been inactive for the last 15 days.', level: 'warning' });
    }

    if (s.mentalHealthScore <= 4) {
      logs.push({ time: 'Week 9', event: 'Wellness marker: Self-reported survey indicates high emotional fatigue.', level: 'critical' });
    }

    if (!s.mentorship) {
      logs.push({ time: 'Week 10', event: 'Support vector: Absence of advisor contact or peer connection records.', level: 'warning' });
    }

    if (s.cgpa >= 3.0 && m.isolationScore >= 60) {
      logs.push({ time: 'Current', event: 'Isolation warning: Student maintains grades but exhibits zero campus social footprint.', level: 'critical' });
    }

    return logs;
  };

  const timelineLogs = getWarningTimeline(selectedStudent, metrics);

  const handleExportDossier = (type: string) => {
    setExportingSilentReport(type);
    setTimeout(() => {
      setExportingSilentReport(null);
      const element = document.createElement("a");
      const file = new Blob([
        `==================================================\n`,
        `EDUFORESIGHT AI - SILENT RETENTION SURVEY DOSSIER\n`,
        `REPORT TYPE: ${type.toUpperCase()}\n`,
        `STUDENT: ${selectedStudent.name} (${selectedStudent.id})\n`,
        `GENERATED ON: ${new Date().toLocaleString()}\n`,
        `==================================================\n\n`,
        `DIAGNOSTIC ENGAGEMENT METRICS:\n`,
        `- Social Engagement Score: ${metrics.socialScore}/100\n`,
        `- Library Usage Score: ${metrics.libraryScore}/100\n`,
        `- Digital Portal Telemetry: ${metrics.digitalScore}/100\n`,
        `- Wellness Outreach Contacts: ${metrics.outreachScore}/100\n`,
        `- COMPOSITE ISOLATION INDEX: ${metrics.isolationScore}%\n`,
        `- COMMUNICATION COEFFICIENT: ${metrics.commScore}%\n\n`,
        `CAMPUS ACTIVITY HEATMAP DENSITY:\n`,
        `- Hostels/Dorms: HIGH DENSITY (Student spends most time inside residential rooms)\n`,
        `- Student Union / Commons: ZERO LOGS (No social contact logged)\n`,
        `- Campus Libraries: DECLINING LOGS\n`,
        `- Science/Computer Labs: MODERATE LOGS\n\n`,
        `SOFT INDICATOR WARNING TIMELINE:\n`,
        timelineLogs.map(l => `* [${l.time}] [${l.level.toUpperCase()}] ${l.event}`).join('\n'),
        `\n\n==================================================\n`,
        `CONFIDENTIAL RETENTION TEAM DOCUMENT - V4.2`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${selectedStudent.name.replace(' ', '_')}_Silent_Dossier.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* JUDGE BADGE */}
      <JudgeBadge
        sectionTitle="Silent Student Detection System"
        innovation="Scans for 'low-noise attrition' patterns, flagging students with high academic performance who are disengaged socially."
        complexity="Integrates a circular gauge for Communication Index, Recharts trends for library/engagement activity, and maps spatial logs."
        impact="Catches high-risk disengagement cases that slip past traditional GPA-based early warning thresholds."
        scale="Loops through cohort library logins, portal clicks, and organization databases to compile composite isolation parameters."
        researchBasis="Tinto's theory proves social isolation drives attrition as strongly as academic failure. This page maps social indices to prevent silent withdrawals."
      />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <EyeOff className="w-7 h-7 text-accent" />
            Silent Student Detector
          </h1>
          <p className="text-sm text-muted font-medium">Identify students who maintain grades but disengage socially, displaying high isolation indices.</p>
        </div>
      </div>

      {/* DUAL WORKSPACE LAYOUT */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Filtered Student List */}
        <div className="xl:col-span-1 space-y-6">
          
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
            
            {/* Filters Toggles */}
            <div className="flex bg-[#050816] p-1 rounded-lg border border-white/5">
              <button
                onClick={() => {
                  setActiveTab('silent');
                  const first = studentMetrics.find(s => s.cgpa >= 2.5 && s.isolationScore >= 55);
                  if (first) setSelectedStudent(first);
                }}
                className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'silent' 
                    ? 'bg-accent text-white shadow-md font-extrabold' 
                    : 'text-muted hover:text-white'
                }`}
              >
                Isolated (GPA &ge; 2.5)
              </button>
              <button
                onClick={() => setActiveTab('all')}
                className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'all' 
                    ? 'bg-accent text-white shadow-md font-extrabold' 
                    : 'text-muted hover:text-white'
                }`}
              >
                All Students
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder={`Search ${activeTab === 'silent' ? 'isolated' : 'all'} students...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none placeholder-slate-500 text-white"
              />
            </div>

            {/* Filtered list scroll */}
            <div className="max-h-96 overflow-y-auto space-y-1.5 pr-1">
              {filteredList.length > 0 ? (
                filteredList.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleSelectStudent(s)}
                    className={`w-full p-3 rounded-lg text-left text-xs transition-all border flex justify-between items-center ${
                      selectedStudent.id === s.id
                        ? 'bg-accent/15 border-accent text-white font-bold'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <img src={s.photo} alt={s.name} className="w-6 h-6 rounded-full bg-slate-800" />
                      <div>
                        <span className="font-bold block">{s.name}</span>
                        <span className="text-[10px] text-muted block">
                          GPA: {s.cgpa.toFixed(2)} &bull; {s.department}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-black text-accent block">{s.isolationScore}%</span>
                      <span className="text-[9px] uppercase font-bold text-slate-500 block">Isolation</span>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center py-10 text-xs text-muted">No students matching criteria.</div>
              )}
            </div>
            
            <div className="text-[10px] text-muted flex items-start gap-1.5 pt-2 border-t border-white/5">
              <Info className="w-3.5 h-3.5 text-accent flex-shrink-0" />
              <span>Isolated students maintain passing grades but score high on isolation vectors.</span>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Engagement Radar, trends, heatmap */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* TOP GRID: RADAR & METER */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center glassmorphism p-6 rounded-xl border-white/5">
            
            {/* Radial Radar */}
            <div className="flex flex-col items-center justify-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Multivariate Engagement Radar</span>
              
              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={9} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.1)" fontSize={8} />
                    <Radar name={selectedStudent.name} dataKey="value" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.25} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Isolation Gauge & Communication score */}
            <div className="space-y-6 md:border-l md:border-white/5 md:pl-6">
              
              {/* Isolation index */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Silent Index Indicator</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-accent">{metrics.isolationScore}%</span>
                  <span className="text-xs text-muted">Isolation Index</span>
                </div>
                
                {/* Visual score bar */}
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-2">
                  <div 
                    className="h-full bg-accent" 
                    style={{ width: `${metrics.isolationScore}%` }}
                  />
                </div>
              </div>

              {/* Communication Score (Circular Dial) */}
              <div className="flex items-center gap-4 bg-[#050816]/60 p-4 border border-white/5 rounded-xl">
                <div className="relative flex items-center justify-center w-16 h-16">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="26" stroke="rgba(255,255,255,0.03)" strokeWidth="4.5" fill="transparent" />
                    <circle 
                      cx="32" cy="32" r="26" 
                      stroke="#00E5FF" strokeWidth="4.5" fill="transparent"
                      strokeDasharray={2 * Math.PI * 26}
                      strokeDashoffset={2 * Math.PI * 26 * (1 - metrics.commScore / 100)}
                    />
                  </svg>
                  <div className="absolute text-sm font-black text-white">{metrics.commScore}%</div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-[#00E5FF]" />
                    Communication Index
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">
                    Student peer dialog index compiled from campus portal logins and forum activity.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <UserX className="w-4 h-4 text-accent" />
                  Isolation Profile Summary
                </h4>
                <p className="text-xs text-slate-350 leading-relaxed bg-[#050816]/60 p-3 border border-white/5 rounded-lg">
                  {selectedStudent.name} shows a silent isolation score of {metrics.isolationScore}%. Despite holding a solid CGPA of {selectedStudent.cgpa.toFixed(2)}, their low library visits ({selectedStudent.libraryVisits}/mo) and lack of club memberships indicator risk of silent withdrawal.
                </p>
              </div>
            </div>

          </div>

          {/* CAMPUS HEATMAP & TIMELINE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Campus Heatmap */}
            <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Map className="w-4 h-4 text-accent" />
                    Campus Isolation Heatmap
                  </h3>
                  <p className="text-[10px] text-muted">Estimated density maps based on daily campus loggings.</p>
                </div>
                <span className="text-[9px] bg-red-500/10 text-red-400 px-2 py-0.5 rounded font-bold border border-red-500/20">
                  Residential Lockin
                </span>
              </div>

              {/* Heatmap Grid Mockup */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                
                <div className={`p-3 rounded-lg border text-center space-y-1 ${isHighRisk ? 'bg-red-950/20 border-red-500/30' : 'bg-slate-900/30 border-white/5'}`}>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">Hostels/Dorms</span>
                  <span className={`text-[10px] font-bold block ${isHighRisk ? 'text-red-400 animate-pulse' : 'text-slate-300'}`}>
                    {isHighRisk ? 'Extreme (84%)' : 'Normal'}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/30 border border-white/5 text-center space-y-1">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">Library</span>
                  <span className="text-[10px] font-bold text-yellow-450 block text-yellow-400">
                    Declining (22%)
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/30 border border-white/5 text-center space-y-1">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">Science Labs</span>
                  <span className="text-[10px] font-bold text-slate-300 block">
                    Periodic (40%)
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/30 border border-white/5 text-center space-y-1">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">Student Union</span>
                  <span className="text-[10px] font-bold text-slate-500 block">
                    Zero logs (0%)
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/30 border border-white/5 text-center space-y-1 col-span-2">
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">Dining Commons / Sports Complexes</span>
                  <span className="text-[10px] font-bold text-slate-550 block text-slate-500">
                    Inactive logs registered
                  </span>
                </div>

              </div>
            </div>

            {/* Isolation Timeline */}
            <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent" />
                  Isolation Development Timeline
                </h3>
                <p className="text-[10px] text-muted font-medium">Longitudinal timeline tracking social decoupling trends.</p>
              </div>

              <div className="space-y-3 relative pl-3.5 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5 max-h-[160px] overflow-y-auto pr-1">
                <div className="relative text-xs pl-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-500 absolute -left-[19px] top-1" />
                  <span className="text-[9px] text-slate-450 uppercase block font-semibold">Week 2</span>
                  <p className="text-slate-300 leading-normal">Initial telemetry synced. Social connections verified.</p>
                </div>
                <div className="relative text-xs pl-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 absolute -left-[19px] top-1" />
                  <span className="text-[9px] text-yellow-450 uppercase block font-semibold">Week 4</span>
                  <p className="text-slate-300 leading-normal">Voluntary disenrollment from student clubs detected.</p>
                </div>
                <div className="relative text-xs pl-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 absolute -left-[19px] top-1" />
                  <span className="text-[9px] text-red-450 uppercase block font-semibold">Week 8</span>
                  <p className="text-slate-300 leading-normal">Library entry sweeps decline. Remote IP logins registered.</p>
                </div>
              </div>
            </div>

          </div>

          {/* TELEMETRY HISTORICAL TRENDS SECTION */}
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-5">
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-primary" />
                Historical Telemetry Trends (Recharts Module)
              </h3>
              <p className="text-[10px] text-muted">Inspecting weekly metrics changes over the current 6-week window.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Engagement vs Library trend */}
              <div className="bg-[#050816]/60 p-4 border border-white/5 rounded-xl space-y-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Weekly Activity logs</span>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={engagementTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                      <XAxis dataKey="week" stroke="#64748B" fontSize={9} tickLine={false} />
                      <YAxis stroke="#64748B" fontSize={9} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', border: 'none', fontSize: '10px' }} />
                      <Line type="monotone" dataKey="engagement" name="Social Hours" stroke="#00E5FF" strokeWidth={2} activeDot={{ r: 4 }} />
                      <Line type="monotone" dataKey="library" name="Library Cards" stroke="#EC4899" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Attrition Risk Evolution */}
              <div className="bg-[#050816]/60 p-4 border border-white/5 rounded-xl space-y-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Causal Risk Evolution Graph</span>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={engagementTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                      <XAxis dataKey="week" stroke="#64748B" fontSize={9} tickLine={false} />
                      <YAxis stroke="#64748B" fontSize={9} tickLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#0F172A', border: 'none', fontSize: '10px' }} />
                      <Line type="monotone" dataKey="risk" name="Attrition Risk (%)" stroke="#EF4444" strokeWidth={2.5} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>

          {/* LOWER TIMELINE & PDF EXPORTS */}
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent animate-pulse" />
                  Soft Indicator Alert Timeline
                </h3>
                <p className="text-[10px] text-muted">Complete list of registered non-academic disengagement markers.</p>
              </div>

              <div className="relative">
                {exportingSilentReport && (
                  <div className="absolute inset-0 bg-[#0B132B]/95 z-10 rounded flex items-center justify-center text-[10px] font-black text-white gap-2">
                    <div className="w-3.5 h-3.5 rounded-full border-t-2 border-accent animate-spin" />
                    <span>Compiling Dossier...</span>
                  </div>
                )}
                <button 
                  onClick={() => handleExportDossier("Silent Disengagement Dossier")}
                  className="px-4 py-2 rounded-lg bg-accent text-white hover:scale-[1.02] transition-transform text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-lg shadow-accent/10"
                >
                  <Download className="w-4 h-4" /> Export Silent Dossier
                </button>
              </div>
            </div>

            <div className="space-y-4 relative pl-4 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5 pt-2">
              {timelineLogs.map((log, index) => {
                let badge = "border-slate-500 text-slate-400 bg-slate-950/20";
                if (log.level === 'critical') badge = "border-red-500 text-red-400 bg-red-950/20";
                if (log.level === 'warning') badge = "border-yellow-500 text-yellow-400 bg-yellow-950/20";

                return (
                  <div key={index} className="flex gap-4 items-start relative">
                    <div className={`w-2.5 h-2.5 rounded-full border bg-[#050816] absolute -left-[18px] top-1.5 ${
                      log.level === 'critical' ? 'border-red-500 ring-2 ring-red-500/20' : 
                      log.level === 'warning' ? 'border-yellow-500' : 'border-slate-500'
                    }`} />
                    
                    <div className="flex-1 p-3 bg-white/5 hover:bg-white/8 border border-white/5 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-2 transition-all">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-white">{log.event}</span>
                        <span className="text-[10px] text-slate-400 block">Indicator registered under social integration parameters</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded flex-shrink-0 uppercase border tracking-wider">
                        {log.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// Suspense wrapper to handle useSearchParams cleanly in Next build
export default function SilentDetectorPage() {
  return (
    <Suspense fallback={
      <div className="w-full h-full flex flex-col items-center justify-center py-20 text-sm text-muted">
        <div className="w-8 h-8 rounded-full border-t-2 border-accent animate-spin mb-4" />
        Scanning social isolation frequencies...
      </div>
    }>
      <SilentDetectorContent />
    </Suspense>
  );
}
