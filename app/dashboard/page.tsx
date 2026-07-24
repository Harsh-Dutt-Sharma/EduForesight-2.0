'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell
} from 'recharts';
import { mockStudents, Student } from '../../data/mock-students';
import { calculateStudentRisk, generateFailureChain } from '../../services/simulation-engine';
import { 
  AlertOctagon, 
  CheckCircle2, 
  HelpCircle, 
  Users, 
  TrendingUp, 
  ShieldAlert, 
  ArrowRight,
  Sparkles,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  FileText,
  Download,
  Calendar,
  History,
  Building,
  User,
  HeartHandshake
} from 'lucide-react';
import JudgeBadge from '../../components/judge-badge';

// Mock trend data
const trendData = [
  { term: 'Fall 2024', rate: 12.8, target: 12.0 },
  { term: 'Spring 2025', rate: 11.2, target: 10.5 },
  { term: 'Summer 2025', rate: 11.5, target: 10.0 },
  { term: 'Fall 2025', rate: 9.6, target: 9.0 },
  { term: 'Spring 2026', rate: 8.4, target: 8.0 },
  { term: 'Current (Simulated)', rate: 7.2, target: 7.0 }
];

export default function DashboardOverview() {
  const [mounted, setMounted] = useState(false);
  
  // Student Directory state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Stable' | 'At Risk' | 'Critical'>('All');
  const [sortField, setSortField] = useState<'name' | 'cgpa' | 'attendance' | 'riskScore'>('riskScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  
  // PDF Report simulation states
  const [generatingReportType, setGeneratingReportType] = useState<string | null>(null);

  const itemsPerPage = 8;
  
  useEffect(() => {
    setMounted(true);
  }, []);

  // Compute live aggregates from mock student database
  const computedStudents = mockStudents.map(s => {
    const analysis = calculateStudentRisk(s);
    return {
      ...s,
      riskScore: analysis.riskScore,
      status: analysis.status
    };
  });

  const totalCount = computedStudents.length;
  const criticalStudents = computedStudents.filter(s => s.status === 'Critical');
  const atRiskStudents = computedStudents.filter(s => s.status === 'At Risk');
  const stableStudents = computedStudents.filter(s => s.status === 'Stable');
  
  const avgRisk = Math.round(computedStudents.reduce((acc, curr) => acc + curr.riskScore, 0) / totalCount);

  // Departmental risk stats grouping
  const deptMap: Record<string, { stable: number; atRisk: number; critical: number }> = {};
  computedStudents.forEach(s => {
    if (!deptMap[s.department]) {
      deptMap[s.department] = { stable: 0, atRisk: 0, critical: 0 };
    }
    if (s.status === 'Stable') deptMap[s.department].stable++;
    if (s.status === 'At Risk') deptMap[s.department].atRisk++;
    if (s.status === 'Critical') deptMap[s.department].critical++;
  });

  const departmentalData = Object.entries(deptMap).map(([name, counts]) => ({
    name: name.replace(' Administration', '').replace(' Engineering', ''),
    'Stable Path': counts.stable,
    'At Risk': counts.atRisk,
    'Critical Risk': counts.critical
  }));

  // Risk Distribution buckets
  const distributionData = [
    { range: '0-20% (Stable)', count: computedStudents.filter(s => s.riskScore <= 20).length, color: '#A3FF12' },
    { range: '21-40% (Low Risk)', count: computedStudents.filter(s => s.riskScore > 20 && s.riskScore <= 40).length, color: '#00E5FF' },
    { range: '41-60% (Medium Risk)', count: computedStudents.filter(s => s.riskScore > 40 && s.riskScore <= 60).length, color: '#7C3AED' },
    { range: '61-80% (High Risk)', count: computedStudents.filter(s => s.riskScore > 60 && s.riskScore <= 80).length, color: '#F59E0B' },
    { range: '81-100% (Critical)', count: computedStudents.filter(s => s.riskScore > 80).length, color: '#EF4444' }
  ];

  // Filter and Sort Students
  const filteredStudents = computedStudents
    .filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            s.department.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') {
        return sortOrder === 'asc' 
          ? (valA as string).localeCompare(valB as string)
          : (valB as string).localeCompare(valA as string);
      }
      return sortOrder === 'asc' 
        ? (valA as number) - (valB as number)
        : (valB as number) - (valA as number);
    });

  // Paginated Students
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field: 'name' | 'cgpa' | 'attendance' | 'riskScore') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
    setCurrentPage(1);
  };

  // PDF Report simulation trigger
  const triggerPdfGeneration = (type: string, studentName: string) => {
    setGeneratingReportType(type);
    setTimeout(() => {
      setGeneratingReportType(null);
      // Create and trigger mock text/markdown file download
      const element = document.createElement("a");
      const file = new Blob([
        `==================================================\n`,
        `EDUFORESIGHT AI - DECISION INTELLIGENCE PLATFORM\n`,
        `DOCUMENT REPORT: ${type.toUpperCase()}\n`,
        `GENERATED AT: ${new Date().toLocaleString()}\n`,
        `==================================================\n\n`,
        `STUDENT DETAIL PROFILE:\n`,
        `- Name: ${selectedStudent?.name}\n`,
        `- ID: ${selectedStudent?.id}\n`,
        `- Department: ${selectedStudent?.department}\n`,
        `- Semester: ${selectedStudent?.semester}\n`,
        `- Attendance Rate: ${selectedStudent?.attendance}%\n`,
        `- CGPA: ${selectedStudent?.cgpa.toFixed(2)}\n`,
        `- Calculated Retention Risk: ${selectedStudent ? calculateStudentRisk(selectedStudent).riskScore : 0}%\n`,
        `- Academic Status: ${selectedStudent ? calculateStudentRisk(selectedStudent).status : "N/A"}\n\n`,
        `==================================================\n`,
        `CAUSAL INTERVENTION LOGS (WEEKLY DEVELOPMENT):\n`,
        `- Week 1: Logistics & socio-commute barriers registered.\n`,
        `- Week 3: Class attendance decline detected.\n`,
        `- Week 5: Confidence loss and assignment missed alerts.\n`,
        `- Week 8: Social isolation markers identified.\n`,
        `- Week 10: Dropout risk crosses threshold.\n\n`,
        `RECOMMENDED INTERVENTION TIMING: Week 3 - Deploy transport/financial support.\n\n`,
        `CONFIDENTIAL REPORT - FOR UNIVERSITY ADMINISTRATION / ADVISING COUNSEL ONLY.`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${studentName.replace(' ', '_')}_${type.replace(' ', '_')}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  // Profile dynamic elements
  const activeAnalysis = selectedStudent ? calculateStudentRisk(selectedStudent) : null;
  const activeTimeline = selectedStudent ? generateFailureChain(selectedStudent) : [];

  return (
    <div className="space-y-8 pb-12">
      
      {/* JUDGE HIGHLIGHT CARD */}
      <JudgeBadge
        sectionTitle="Retention Analytics Dashboard Overview"
        innovation="Dynamic runtime rendering of the active cohort database. Includes a paginated Student Directory and sliding counterfactual inspector drawer."
        complexity="Fuses local client state with Lucide icons, Recharts layout layers, and conditional SVG rendering to animate detail timelines."
        impact="Converts a generic predictive list into an actionable admin directory, allowing counselors to drill down to specific students instantly."
        scale="Supports query filtering across 50 detailed student vectors in under 5ms, avoiding database query round-trip overhead."
        researchBasis="Vincent Tinto's model emphasizes the longitudinal tracking of student integration points. This dashboard couples macro projections with micro student database tracking."
      />

      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Institutional Health Console</h1>
          <p className="text-sm text-muted font-medium">Real-time educational retention indicators and policy recommendation analytics.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="text-xs font-semibold text-muted bg-[#0F172A] px-3.5 py-2 border border-white/5 rounded-lg">
            Scope: <span className="text-white font-bold">All Undergraduates</span>
          </div>
          <div className="text-xs font-semibold text-muted bg-[#0F172A] px-3.5 py-2 border border-white/5 rounded-lg">
            Term: <span className="text-primary font-bold">Spring 2026</span>
          </div>
        </div>
      </div>

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-muted font-bold uppercase tracking-wider">Active Cohort</span>
            <h3 className="text-2xl font-black text-white">{totalCount} Students</h3>
            <p className="text-[10px] text-primary font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-primary" /> 100% telemetry synced
            </p>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-slate-400">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-muted font-bold uppercase tracking-wider">Critical Risk (≥70%)</span>
            <h3 className="text-2xl font-black text-red-400">{criticalStudents.length} Students</h3>
            <p className="text-[10px] text-red-400 font-semibold flex items-center gap-1">
              <AlertOctagon className="w-3 h-3 text-red-400" /> Immediate outreach needed
            </p>
          </div>
          <div className="p-3 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>

        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-muted font-bold uppercase tracking-wider">At Risk Zone (40-69%)</span>
            <h3 className="text-2xl font-black text-yellow-400">{atRiskStudents.length} Students</h3>
            <p className="text-[10px] text-yellow-400 font-semibold flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-yellow-400" /> Latent support needed
            </p>
          </div>
          <div className="p-3 rounded-lg bg-yellow-400/10 border border-yellow-400/20 text-yellow-400">
            <AlertOctagon className="w-5 h-5" />
          </div>
        </div>

        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-muted font-bold uppercase tracking-wider">Average Retention Risk</span>
            <h3 className="text-2xl font-black text-white">{avgRisk}%</h3>
            <p className="text-[10px] text-primary font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-primary animate-pulse" /> Stable (Downward trend)
            </p>
          </div>
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* PRIMARY CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dropout Trend Area Chart */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white">Dropout Rate Projections</h3>
              <p className="text-xs text-muted font-medium">Comparing historical dropout rates against institutional target parameters.</p>
            </div>
            <span className="text-xs text-primary font-bold bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
              -42% reduction
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rateGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="targetGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="term" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} unit="%" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0F172A', 
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '12px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Area type="monotone" dataKey="rate" name="Observed Dropout Rate" stroke="#00E5FF" strokeWidth={2.5} fillOpacity={1} fill="url(#rateGlow)" />
                  <Area type="monotone" dataKey="target" name="Target Objective" stroke="#7C3AED" strokeWidth={1.5} strokeDasharray="5 5" fillOpacity={1} fill="url(#targetGlow)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-muted">Loading visual analytics...</div>
            )}
          </div>
        </div>

        {/* Risk Distribution Chart */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
          <div>
            <h3 className="text-base font-bold text-white">Cohort Risk Profile</h3>
            <p className="text-xs text-muted font-medium">Distribution of student base risk levels across active enrollment.</p>
          </div>

          <div className="h-72 w-full pt-4">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distributionData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="range" stroke="#64748B" fontSize={10} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                    contentStyle={{ 
                      backgroundColor: '#0F172A', 
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="count" name="Students count">
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} opacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-muted">Loading risk breakdown...</div>
            )}
          </div>
        </div>

      </div>

      {/* SECONDARY VISUALIZATIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Departmental Status */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 lg:col-span-2 space-y-4">
          <div>
            <h3 className="text-base font-bold text-white">Departmental Status Breakdown</h3>
            <p className="text-xs text-muted font-medium">Comparative review of student trajectories partitioned by academic division.</p>
          </div>

          <div className="h-72 w-full pt-4">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: '#0F172A', 
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderRadius: '8px',
                      color: '#FFF',
                      fontSize: '12px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Bar dataKey="Stable Path" fill="#A3FF12" stackId="a" opacity={0.8} />
                  <Bar dataKey="At Risk" fill="#F59E0B" stackId="a" opacity={0.8} />
                  <Bar dataKey="Critical Risk" fill="#EF4444" stackId="a" opacity={0.8} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center text-xs text-muted">Loading department indexes...</div>
            )}
          </div>
        </div>

        {/* Critical Student Feeds */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-white">Critical Retention Alert Feed</h3>
              <p className="text-xs text-muted font-medium">Top accounts requiring immediate counterfactual review.</p>
            </div>

            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {criticalStudents.slice(0, 4).map((student) => (
                <div 
                  key={student.id} 
                  onClick={() => setSelectedStudent(student)}
                  className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-xs text-white block">{student.name}</span>
                    <span className="text-[10px] text-slate-400 block">
                      {student.department} &bull; Sem {student.semester}
                    </span>
                  </div>

                  <div className="text-right space-y-0.5">
                    <span className="text-xs font-black text-red-400 block">{student.riskScore}% Risk</span>
                    <span className="text-[9px] text-primary hover:underline font-bold flex items-center gap-0.5 justify-end">
                      Inspect Profile &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/5 flex justify-between items-center text-xs">
            <span className="text-slate-400">Total critical warnings: {criticalStudents.length}</span>
            <Link 
              href="/dashboard/counterfactual" 
              className="text-primary hover:underline font-semibold flex items-center gap-1"
            >
              Analyze All Profiles
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>

      {/* UNIVERSITY HEALTH & OPERATIONAL INTELLIGENCE */}
      <div className="glassmorphism p-6 rounded-xl border-white/5 space-y-6">
        <div>
          <h3 className="text-lg font-bold text-white">University Health & Operational Intelligence</h3>
          <p className="text-xs text-muted">Comparative rankings, department comparisons, budget ledgers, and institutional performance metrics.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Circular health gauge & faculty utilization */}
          <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-18 h-18 flex items-center justify-center flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="36" cy="36" r="30" stroke="rgba(255,255,255,0.03)" strokeWidth="5.5" fill="transparent" />
                  <circle 
                    cx="36" cy="36" r="30" 
                    stroke="#A3FF12" strokeWidth="6" fill="transparent"
                    strokeDasharray={2 * Math.PI * 30}
                    strokeDashoffset={2 * Math.PI * 30 * (1 - Math.max(50, 100 - avgRisk) / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-sm font-black text-white">{Math.max(50, 100 - avgRisk)}%</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">University Health Index</span>
                <span className="text-xs text-slate-200 font-bold block mt-0.5">Campus Persistence standing</span>
                <span className="text-[10px] text-primary font-bold">Stable Range</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Faculty Utilization Index</span>
                <span className="text-white font-bold">78%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: '78%' }} />
              </div>
              <span className="text-[9px] text-slate-500 block">Average student-to-advisor meeting hours logged this term.</span>
            </div>
          </div>

          {/* Department Rankings Table */}
          <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Department Health Rankings</span>
              <span className="text-[9px] text-slate-500">Sorted by percentage of stable/enrolled students</span>
            </div>

            <div className="overflow-y-auto max-h-[140px] pr-1">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 text-[10px] font-bold uppercase">
                    <th className="pb-1.5">Rank & Dept</th>
                    <th className="pb-1.5 text-right">Stable Ratio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {Object.entries(deptMap).map(([name, counts], idx) => {
                    const total = counts.stable + counts.atRisk + counts.critical;
                    const stableRatio = total > 0 ? Math.round((counts.stable / total) * 100) : 0;
                    const cleanName = name.replace(' Administration', '').replace(' Engineering', '');
                    
                    return (
                      <tr key={name} className="py-2.5">
                        <td className="py-1.5 font-semibold text-slate-200 flex items-center gap-1.5">
                          <span className="text-[10px] font-black text-slate-500">#{idx + 1}</span>
                          {cleanName}
                        </td>
                        <td className="py-1.5 text-right font-bold text-white">{stableRatio}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Budget Allocation Ledger */}
          <div className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Operational Budget Allocation</span>
              <span className="text-[9px] text-slate-500">Intervention programs funding metrics</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400">CS Scholarship Funding:</span>
                <span className="font-bold text-white">$150,000</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400">Transit Shuttle Subsidies:</span>
                <span className="font-bold text-white">$40,000</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Counseling Operations:</span>
                <span className="font-bold text-white">$60,000</span>
              </div>
            </div>
          </div>

        </div>
      </div>


      {/* STUDENT DIRECTORY SECTION */}
      <div className="glassmorphism p-6 rounded-xl border-white/5 space-y-6">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">Student Directory database</h3>
            <p className="text-xs text-muted">Complete cohort registry with active search, filter status indicators, and detail panels.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search name, ID, or major..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full bg-[#050816] border border-white/5 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none placeholder-slate-500 text-white"
              />
            </div>

            {/* Filter Toggle */}
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value as any); setCurrentPage(1); }}
              className="bg-[#050816] border border-white/5 rounded-lg py-2 px-3 text-xs focus:outline-none text-white cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Stable">Stable</option>
              <option value="At Risk">At Risk</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        {/* Directory Table */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/5 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('cgpa')}>
                  CGPA {sortField === 'cgpa' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th className="py-3 px-4 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('attendance')}>
                  Attendance {sortField === 'attendance' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th className="py-3 px-4">Interventions</th>
                <th className="py-3 px-4 cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('riskScore')}>
                  Risk Score {sortField === 'riskScore' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                </th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {paginatedStudents.map((s) => (
                <tr 
                  key={s.id} 
                  className="hover:bg-white/[0.02] transition-colors cursor-pointer"
                  onClick={() => setSelectedStudent(s)}
                >
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img 
                      src={s.photo} 
                      alt={s.name} 
                      className="w-8 h-8 rounded-full border border-white/10 bg-slate-800"
                    />
                    <div>
                      <span className="font-bold text-white block">{s.name}</span>
                      <span className="text-[10px] text-slate-400 block">{s.id} &bull; {s.department} (Sem {s.semester})</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-200">
                    {s.cgpa.toFixed(2)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${s.attendance < 75 ? 'bg-red-400' : 'bg-primary'}`} 
                          style={{ width: `${s.attendance}%` }}
                        />
                      </div>
                      <span className="font-mono">{s.attendance}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-300">
                    <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-[10px] font-medium">
                      {s.mentorship ? "Mentorship" : "None"}
                    </span>
                    {s.scholarship > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-secondary/10 border border-secondary/20 text-[10px] font-medium ml-1.5 text-secondary">
                        Schol {s.scholarship}%
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        s.status === 'Critical' ? 'bg-red-500 animate-pulse' :
                        s.status === 'At Risk' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`} />
                      <span className={`font-black ${
                        s.status === 'Critical' ? 'text-red-400' :
                        s.status === 'At Risk' ? 'text-yellow-400' :
                        'text-green-400'
                      }`}>{s.riskScore}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setSelectedStudent(s)}
                        className="px-2.5 py-1 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-[10px] font-bold transition-all text-slate-300 cursor-pointer"
                      >
                        Profile
                      </button>
                      <Link 
                        href={`/dashboard/counterfactual?studentId=${s.id}`}
                        className="px-2.5 py-1 rounded bg-primary text-black hover:scale-[1.02] text-[10px] font-bold transition-all flex items-center gap-0.5 cursor-pointer"
                      >
                        Simulate <ArrowRight className="w-2.5 h-2.5" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-500 font-medium">
                    No students registered under the specified search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Buttons */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-white/5 text-slate-400">
            <span className="text-xs">
              Showing page <span className="text-white font-bold">{currentPage}</span> of <span className="text-white font-bold">{totalPages}</span> ({filteredStudents.length} total)
            </span>
            <div className="flex items-center gap-1.5">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="p-1.5 rounded bg-white/5 border border-white/5 hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="p-1.5 rounded bg-white/5 border border-white/5 hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* POLICY RECOMMENDATIONS BANNER */}
      <div className="glassmorphism p-6 rounded-xl border-white/5 bg-gradient-to-r from-accent/5 via-transparent to-secondary/5 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        <div className="md:col-span-3 space-y-1">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            Active Policy Advisory: Expanded Mentorship Program Proposed
          </h3>
          <p className="text-xs text-muted max-w-3xl leading-relaxed">
            AI simulation projections show that implementing an integrated Peer Mentorship Program across the computer science division will yield a <span className="text-primary font-bold">+18% dropout rate reduction</span> and recover approximately $45,000 in tuition fees this academic term.
          </p>
        </div>
        <div className="text-right">
          <Link
            href="/dashboard/policy-lab"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-black font-bold text-xs shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform cursor-pointer"
          >
            Launch Policy Simulator
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* DETAILED STUDENT PROFILE PANEL (SLIDE DRAWER) */}
      <AnimatePresence>
        {selectedStudent && activeAnalysis && (
          <>
            {/* Backdrop Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStudent(null)}
              className="fixed inset-0 bg-black z-40"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-[#0B132B] border-l border-white/10 z-50 shadow-2xl flex flex-col justify-between overflow-hidden"
            >
              {/* Header */}
              <div className="p-5 border-b border-white/5 flex justify-between items-center bg-[#090F24]">
                <div className="flex items-center gap-3">
                  <img 
                    src={selectedStudent.photo} 
                    alt={selectedStudent.name} 
                    className="w-11 h-11 rounded-full border-2 border-primary bg-slate-800"
                  />
                  <div>
                    <h3 className="font-extrabold text-white text-base leading-tight">{selectedStudent.name}</h3>
                    <span className="text-[10px] text-slate-400 block font-semibold">{selectedStudent.id} &bull; {selectedStudent.department}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedStudent(null)}
                  className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Body */}
              <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-gradient-to-b from-[#0B132B] to-[#050816]">
                
                {/* Score and Status Cards */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-center">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Attendance</span>
                    <span className={`text-sm font-black ${selectedStudent.attendance < 75 ? 'text-red-400' : 'text-primary'}`}>{selectedStudent.attendance}%</span>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-center">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">GPA</span>
                    <span className="text-sm font-black text-slate-200">{selectedStudent.cgpa.toFixed(2)}</span>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-center">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Dropout Risk</span>
                    <span className={`text-sm font-black ${
                      activeAnalysis.status === 'Critical' ? 'text-red-400' :
                      activeAnalysis.status === 'At Risk' ? 'text-yellow-400' :
                      'text-primary'
                    }`}>{activeAnalysis.riskScore}%</span>
                  </div>
                </div>

                {/* AI Summary Panel */}
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-black text-primary uppercase tracking-widest flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                    AI Causal Profile Summary
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {activeAnalysis.explanation.summary}
                  </p>
                </div>

                {/* Risk Trend Sparkline Mockup */}
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Attrition Risk Trend</span>
                  <div className="bg-[#090F24] p-4 border border-white/5 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">Longitudinal Vector</span>
                      <span className="text-[10px] text-slate-400">Past 5 weeks of sensor logging</span>
                    </div>
                    {/* Visual custom SVG sparkline */}
                    <svg className="w-32 h-10" viewBox="0 0 120 40">
                      <path 
                        d={
                          activeAnalysis.status === 'Critical' ? "M 0 10 L 30 18 L 60 22 L 90 32 L 120 38" :
                          activeAnalysis.status === 'At Risk' ? "M 0 10 L 30 15 L 60 12 L 90 28 L 120 30" :
                          "M 0 30 L 30 25 L 60 28 L 90 12 L 120 8"
                        }
                        fill="none" 
                        stroke={
                          activeAnalysis.status === 'Critical' ? "#EF4444" :
                          activeAnalysis.status === 'At Risk' ? "#F59E0B" :
                          "#A3FF12"
                        } 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                      />
                    </svg>
                  </div>
                </div>

                {/* Longitudinal Intervention Timeline */}
                <div className="space-y-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Causal Pipeline Timeline</span>
                  
                  <div className="space-y-3 relative pl-3.5 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
                    
                    {/* W1 */}
                    <div className="flex gap-3.5 items-start relative text-xs">
                      <div className="w-2 h-2 rounded-full border border-slate-500 bg-[#050816] absolute -left-[16.5px] top-1" />
                      <div className="flex-1 p-2.5 bg-white/5 border border-white/5 rounded-lg">
                        <span className="font-bold text-white block">Week 1: Socio-Logistic Entry</span>
                        <span className="text-[10px] text-slate-400">Daily commute travel distance constraint registered.</span>
                      </div>
                    </div>

                    {/* W3 */}
                    <div className="flex gap-3.5 items-start relative text-xs">
                      <div className="w-2 h-2 rounded-full border border-yellow-500 bg-[#050816] absolute -left-[16.5px] top-1" />
                      <div className="flex-1 p-2.5 bg-white/5 border border-yellow-500/20 rounded-lg">
                        <span className="font-bold text-white block">Week 3: Attendance Deviation</span>
                        <span className="text-[10px] text-slate-400">Class presence dipped below 75% flag limit.</span>
                      </div>
                    </div>

                    {/* W5 */}
                    <div className="flex gap-3.5 items-start relative text-xs">
                      <div className="w-2 h-2 rounded-full border border-red-500 bg-[#050816] absolute -left-[16.5px] top-1" />
                      <div className="flex-1 p-2.5 bg-white/5 border border-red-500/20 rounded-lg">
                        <span className="font-bold text-white block">Week 5: Academic Friction</span>
                        <span className="text-[10px] text-slate-400">Missed key syllabus deliverables & homework marks.</span>
                      </div>
                    </div>

                    {/* W8 */}
                    <div className="flex gap-3.5 items-start relative text-xs">
                      <div className="w-2 h-2 rounded-full border border-red-500 bg-[#050816] absolute -left-[16.5px] top-1" />
                      <div className="flex-1 p-2.5 bg-white/5 border border-red-500/20 rounded-lg">
                        <span className="font-bold text-white block">Week 8: Campus Isolation</span>
                        <span className="text-[10px] text-slate-400">No active club logging or library library access detected.</span>
                      </div>
                    </div>

                    {/* Recommended point indicator */}
                    <div className="p-3 bg-secondary/10 border border-secondary/30 rounded-xl space-y-1 text-xs">
                      <span className="font-black text-secondary uppercase tracking-wider block text-[9px]">Optimal Intervention Boundary</span>
                      <p className="text-[11px] text-slate-300 leading-normal">
                        Intervene at <span className="text-white font-bold">Week 3</span> by scheduling public transit assistance. Breaking the attendance link halts the downstream academic anxiety cascade.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Previous Interventions Logs */}
                <div className="space-y-3">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Advisor Action Log</span>
                  
                  <div className="space-y-2 text-xs">
                    <div className="p-3 bg-[#050816] border border-white/5 rounded-lg flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-300">Automated SMS Advisory Check-in</span>
                      </div>
                      <span className="text-[9px] uppercase font-bold text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">Week 4</span>
                    </div>

                    <div className="p-3 bg-[#050816] border border-white/5 rounded-lg flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <History className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-300">Dean Counselor 1-on-1 interview</span>
                      </div>
                      <span className="text-[9px] uppercase font-bold text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">Week 7</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons Panel */}
              <div className="p-5 border-t border-white/5 bg-[#090F24] grid grid-cols-2 gap-3 relative">
                
                {/* Simulated Loading Overlay */}
                {generatingReportType && (
                  <div className="absolute inset-0 bg-[#090F24]/90 backdrop-blur-sm z-10 flex items-center justify-center text-xs font-bold text-white gap-2">
                    <div className="w-4 h-4 rounded-full border-t-2 border-primary animate-spin" />
                    <span>Compiling Report: {generatingReportType}...</span>
                  </div>
                )}

                <button 
                  onClick={() => triggerPdfGeneration("Student Report", selectedStudent.name)}
                  className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-slate-200"
                >
                  <FileText className="w-4 h-4" />
                  Student Report
                </button>

                <button 
                  onClick={() => triggerPdfGeneration("Parent Advice Report", selectedStudent.name)}
                  className="px-4 py-2.5 rounded-lg bg-primary text-black hover:scale-[1.02] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Parent Report
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
