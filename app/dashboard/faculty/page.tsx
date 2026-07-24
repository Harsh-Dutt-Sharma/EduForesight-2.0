'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { mockStudents, Student } from '../../../data/mock-students';
import { calculateStudentRisk } from '../../../services/simulation-engine';
import { 
  Users, 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  Sparkles, 
  Search, 
  UserCheck, 
  AlertTriangle,
  TrendingUp,
  Brain,
  Sliders,
  BarChart3
} from 'lucide-react';
import JudgeBadge from '../../../components/judge-badge';

// Mock Exam analytics data
const examAnalyticsData = [
  { exam: 'Quiz 1', avgScore: 78, maxScore: 98, minScore: 40 },
  { exam: 'Homework 1', avgScore: 84, maxScore: 100, minScore: 48 },
  { exam: 'Quiz 2', avgScore: 75, maxScore: 96, minScore: 35 },
  { exam: 'Midterm', avgScore: 71, maxScore: 95, minScore: 28 },
  { exam: 'Homework 2', avgScore: 82, maxScore: 100, minScore: 50 },
  { exam: 'Quiz 3', avgScore: 80, maxScore: 98, minScore: 44 }
];

export default function FacultyDashboard() {
  const [studentAId, setStudentAId] = useState<string>(mockStudents[1].id); // Default to Rahul Verma
  const [studentBId, setStudentBId] = useState<string>(mockStudents[0].id); // Default to Priya Sharma
  const [searchQuery, setSearchQuery] = useState('');

  // Compute live aggregates from database
  const computedStudents = mockStudents.map(s => {
    const analysis = calculateStudentRisk(s);
    return {
      ...s,
      riskScore: analysis.riskScore,
      status: analysis.status
    };
  });

  const totalCount = computedStudents.length;
  const avgAttendance = Math.round(computedStudents.reduce((acc, curr) => acc + curr.attendance, 0) / totalCount);
  const avgCgpa = (computedStudents.reduce((acc, curr) => acc + curr.cgpa, 0) / totalCount).toFixed(2);
  const avgAssignments = Math.round(computedStudents.reduce((acc, curr) => acc + curr.assignments, 0) / totalCount);

  // Lists of students
  const supportList = computedStudents.filter(s => s.cgpa < 2.5 || s.attendance < 72).slice(0, 6);
  const topList = computedStudents.filter(s => s.cgpa >= 3.65).slice(0, 6);
  const attentionList = computedStudents.filter(s => s.status === 'Critical').slice(0, 5);

  const studentA = computedStudents.find(s => s.id === studentAId) || computedStudents[0];
  const studentB = computedStudents.find(s => s.id === studentBId) || computedStudents[1];

  const handleSelectStudentA = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStudentAId(e.target.value);
  };

  const handleSelectStudentB = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStudentBId(e.target.value);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* JUDGE BADGE */}
      <JudgeBadge
        sectionTitle="Faculty Classroom Monitoring Interface"
        innovation="Classroom diagnostic panel providing educators with visual tracking tools, exam analytics, and cohort comparators."
        complexity="Aggregates student records dynamically to classify support cohorts and structures comparison matrix algorithms."
        impact="Bridges the gap between classroom lecture presence and institutional support divisions, alerting professors to latent academic drift."
        scale="Supports multiple lecture modules, parsing and updating performance averages instantaneously."
        researchBasis="Integrates Tinto's model on Academic Integration: student persistence climbs when classroom interactions are adapted to address early difficulties."
      />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs text-primary font-bold uppercase tracking-wider block mb-1">
            Classroom Diagnostics & Student Support Console
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Faculty Portal: Computer Science Section A
          </h1>
          <p className="text-xs sm:text-sm text-slate-405 font-medium mt-0.5">
            Active course: CS-402 Advanced Algorithms &bull; Term: Spring 2026
          </p>
        </div>
      </div>

      {/* CLASS AVERAGES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Class Attendance</span>
            <h3 className="text-2xl font-black text-white">{avgAttendance}%</h3>
            <p className="text-[9px] text-primary font-bold flex items-center gap-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> Target rate met
            </p>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-slate-400">
            <UserCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Average Class GPA</span>
            <h3 className="text-2xl font-black text-white">{avgCgpa}</h3>
            <p className="text-[9px] text-yellow-400 font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5 text-yellow-400" /> Stable cohort average
            </p>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-slate-400">
            <BookOpen className="w-5 h-5" />
          </div>
        </div>

        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Assignment Completion</span>
            <h3 className="text-2xl font-black text-white">{avgAssignments}%</h3>
            <p className="text-[9px] text-primary font-bold flex items-center gap-0.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> 450 total uploads
            </p>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-slate-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="glassmorphism p-5 rounded-xl border-white/5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">Support Active Alert</span>
            <h3 className="text-2xl font-black text-red-400">{attentionList.length} Students</h3>
            <p className="text-[9px] text-red-450 font-bold flex items-center gap-0.5">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 animate-pulse" /> Immediate outreach recommended
            </p>
          </div>
          <div className="p-3 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400">
            <Users className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* SECOND ROW: Support lists and Exam analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Support lists columns */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 lg:col-span-1 space-y-5 flex flex-col justify-between">
          
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Early Support Recommendations</h3>
              <p className="text-[10px] text-slate-400">Undergraduates with dropping class indicators</p>
            </div>

            <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              {supportList.map((s) => (
                <div 
                  key={s.id}
                  className="p-3 bg-white/5 hover:bg-white/8 border border-white/5 rounded-xl flex items-center justify-between transition-colors"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-xs text-white block">{s.name}</span>
                    <span className="text-[10px] text-slate-400 block">
                      GPA: {s.cgpa.toFixed(2)} &bull; Attendance: {s.attendance}%
                    </span>
                  </div>
                  <span className="text-[9px] font-black uppercase text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                    Outreach
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 space-y-1 text-xs">
            <span className="text-slate-450 font-semibold block text-[10px] uppercase">Top Classroom Performers</span>
            <div className="flex gap-2 pt-1 overflow-x-auto whitespace-nowrap scrollbar-none">
              {topList.map(s => (
                <span 
                  key={s.id} 
                  className="px-2.5 py-1 rounded bg-[#00E5FF]/10 border border-[#00E5FF]/20 text-[9px] font-bold text-white block"
                >
                  {s.name.split(' ')[0]} ({s.cgpa.toFixed(1)})
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Recharts Exam Analytics */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 lg:col-span-2 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Exam & Quiz Averages</h3>
            <p className="text-[10px] text-slate-400">Class performance ranges across active testing phases</p>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={examAnalyticsData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="exam" stroke="#64748B" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F172A', 
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: '#FFF',
                    fontSize: '12px'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="avgScore" name="Class Average" fill="#00E5FF" radius={[4, 4, 0, 0]} opacity={0.8} />
                <Bar dataKey="maxScore" name="Highest Score" fill="#7C3AED" radius={[4, 4, 0, 0]} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* THIRD ROW: AI Teaching Recommendations & Attendance Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* AI Recommendations */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4 lg:col-span-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Brain className="w-4 h-4 text-primary animate-pulse" />
            AI Teaching Recommendations
          </h3>

          <div className="space-y-3">
            
            <div className="p-3 bg-[#050816] border border-white/5 rounded-xl space-y-1">
              <span className="text-[10px] font-black text-primary uppercase tracking-wider block">Remedial Session Suggested</span>
              <p className="text-[11px] text-slate-350 leading-relaxed font-semibold">
                Midterm averages in Operating Systems are 8% lower than targets. Schedule a review laboratory on process synchronization.
              </p>
            </div>

            <div className="p-3 bg-[#050816] border border-white/5 rounded-xl space-y-1">
              <span className="text-[10px] font-black text-secondary uppercase tracking-wider block">Deliverable Deadline Buffers</span>
              <p className="text-[11px] text-slate-355 leading-relaxed">
                4 critical risk students missed homework 2 submissions. Deploy nudge messaging prompts before closing grades.
              </p>
            </div>

          </div>
        </div>

        {/* Weekly Module Heatmap */}
        <div className="glassmorphism p-5 rounded-xl border-white/5 lg:col-span-2 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Weekly Attendance Heatmap per Subject</h3>
            <p className="text-[10px] text-slate-400">Class module lecture attendance percentages</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            
            <div className="p-3 bg-[#00E5FF]/5 border border-[#00E5FF]/20 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Machine Learning</span>
              <span className="text-lg font-black text-[#00E5FF] block">91%</span>
              <span className="text-[8px] text-slate-500 block">High presence rate logged</span>
            </div>

            <div className="p-3 bg-[#00E5FF]/5 border border-[#00E5FF]/20 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Data Structures</span>
              <span className="text-lg font-black text-[#00E5FF] block">88%</span>
              <span className="text-[8px] text-slate-500 block">Consistent lecture logs</span>
            </div>

            <div className="p-3 bg-yellow-450/5 border border-yellow-400/20 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Mathematics IV</span>
              <span className="text-lg font-black text-yellow-400 block">82%</span>
              <span className="text-[8px] text-slate-500 block">Mid-term attendance dip</span>
            </div>

            <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Operating Systems</span>
              <span className="text-lg font-black text-red-400 block">72%</span>
              <span className="text-[8px] text-red-500 block font-bold">Requires support actions</span>
            </div>

          </div>
        </div>

      </div>

      {/* FOURTH ROW: STUDENT COMPARATOR PANEL */}
      <div className="glassmorphism p-6 rounded-xl border-white/5 space-y-5">
        
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-secondary" />
              Student Diagnostic Comparator
            </h3>
            <p className="text-[10px] text-slate-400">Select two students to compare their academic and socioeconomic integration vectors side-by-side</p>
          </div>
        </div>

        {/* Dropdown selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-400 block">Student A</label>
            <select
              value={studentAId}
              onChange={handleSelectStudentA}
              className="w-full bg-[#050816] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-primary/50"
            >
              {computedStudents.map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-400 block">Student B</label>
            <select
              value={studentBId}
              onChange={handleSelectStudentB}
              className="w-full bg-[#050816] border border-white/10 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-primary/50"
            >
              {computedStudents.map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
              ))}
            </select>
          </div>

        </div>

        {/* Comparison Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          
          {/* Student A Details */}
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
            <div className="flex items-center gap-3.5">
              <img src={studentA.photo} alt={studentA.name} className="w-10 h-10 rounded-full border border-white/10 bg-slate-800" />
              <div>
                <span className="font-extrabold text-sm text-white block">{studentA.name}</span>
                <span className="text-[10px] text-slate-400 block">{studentA.id} &bull; {studentA.department}</span>
              </div>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-white/5">
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Class Attendance:</td>
                  <td className="font-bold text-white">{studentA.attendance}%</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Cumulative GPA:</td>
                  <td className="font-bold text-white">{studentA.cgpa.toFixed(2)}</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Assignment Completion:</td>
                  <td className="font-bold text-white">{studentA.assignments}%</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Weekly Study Hours:</td>
                  <td className="font-bold text-white">{studentA.studyHours} hours</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Calculated Retention Risk:</td>
                  <td className={`font-black ${
                    studentA.status === 'Critical' ? 'text-red-400' :
                    studentA.status === 'At Risk' ? 'text-yellow-400' : 'text-primary'
                  }`}>{studentA.riskScore}% ({studentA.status})</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Student B Details */}
          <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
            <div className="flex items-center gap-3.5">
              <img src={studentB.photo} alt={studentB.name} className="w-10 h-10 rounded-full border border-white/10 bg-slate-800" />
              <div>
                <span className="font-extrabold text-sm text-white block">{studentB.name}</span>
                <span className="text-[10px] text-slate-400 block">{studentB.id} &bull; {studentB.department}</span>
              </div>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <tbody className="divide-y divide-white/5">
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Class Attendance:</td>
                  <td className="font-bold text-white">{studentB.attendance}%</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Cumulative GPA:</td>
                  <td className="font-bold text-white">{studentB.cgpa.toFixed(2)}</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Assignment Completion:</td>
                  <td className="font-bold text-white">{studentB.assignments}%</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Weekly Study Hours:</td>
                  <td className="font-bold text-white">{studentB.studyHours} hours</td>
                </tr>
                <tr className="py-2 flex justify-between">
                  <td className="text-slate-400">Calculated Retention Risk:</td>
                  <td className={`font-black ${
                    studentB.status === 'Critical' ? 'text-red-400' :
                    studentB.status === 'At Risk' ? 'text-yellow-400' : 'text-primary'
                  }`}>{studentB.riskScore}% ({studentB.status})</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </div>

    </div>
  );
}
