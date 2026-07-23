'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { mockStudents } from '../../../data/mock-students';
import { runPolicySimulation } from '../../../services/simulation-engine';
import { 
  BarChart3, 
  HelpCircle, 
  DollarSign, 
  TrendingDown, 
  Sparkles, 
  CheckCircle,
  PiggyBank,
  GraduationCap,
  Download,
  FileText,
  Clock
} from 'lucide-react';
import JudgeBadge from '../../../components/judge-badge';

export default function PolicyLabPage() {
  // Policy parameters state
  const [scholarshipBudget, setScholarshipBudget] = useState(150000);
  const [attendancePolicy, setAttendancePolicy] = useState(75);
  const [transportAssistance, setTransportAssistance] = useState(40000);
  const [mentalHealthBudget, setMentalHealthBudget] = useState(60000);
  const [mentorshipCoverage, setMentorshipCoverage] = useState(60);
  const [internetAccessibility, setInternetAccessibility] = useState(70);

  // PDF report simulation state
  const [generatingPolicyPdf, setGeneratingPolicyPdf] = useState(false);

  // Run simulation
  const simulationInput = {
    scholarshipBudget,
    attendancePolicy,
    transportAssistance,
    mentalHealthBudget,
    mentorshipCoverage,
    internetAccessibility
  };

  const results = runPolicySimulation(mockStudents, simulationInput);

  // Data for charts
  const dropoutChartData = [
    { name: 'Baseline', rate: results.originalDropoutRate, fill: '#64748B' },
    { name: 'Simulated', rate: results.newDropoutRate, fill: '#A3FF12' }
  ];

  const financialChartData = [
    { name: 'Policy Cost', amount: results.budgetCost, fill: '#EF4444' },
    { name: 'Tuition Reclaimed', amount: results.retainedStudentsCount * 18000, fill: '#00E5FF' }
  ];

  const handleReset = () => {
    setScholarshipBudget(0);
    setAttendancePolicy(60);
    setTransportAssistance(0);
    setMentalHealthBudget(0);
    setMentorshipCoverage(0);
    setInternetAccessibility(0);
  };

  // Convert Policy Score to Letter Grade
  const getLetterGrade = (score: number) => {
    if (score >= 95) return 'A+';
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  const letterGrade = getLetterGrade(results.policyScore);

  const handleExportPolicyReport = () => {
    setGeneratingPolicyPdf(true);
    setTimeout(() => {
      setGeneratingPolicyPdf(false);
      const element = document.createElement("a");
      const file = new Blob([
        `==================================================\n`,
        `EDUFORESIGHT AI - STRATEGIC POLICY LAB REPORT\n`,
        `REPORT TYPE: COMPREHENSIVE POLICY PROPOSAL\n`,
        `GENERATED ON: ${new Date().toLocaleString()}\n`,
        `COHORT RESOLUTION: ${mockStudents.length} monitored students\n`,
        `==================================================\n\n`,
        `MODEL POLICY PARAMETERS:\n`,
        `- Scholarship Budget: $${scholarshipBudget.toLocaleString()}\n`,
        `- Attendance Policy Threshold: ${attendancePolicy}%\n`,
        `- Transport Shuttle Funding: $${transportAssistance.toLocaleString()}\n`,
        `- Mental Health Budget Allocation: $${mentalHealthBudget.toLocaleString()}\n`,
        `- Peer Mentorship Coverage: ${mentorshipCoverage}%\n`,
        `- Internet Accessibility Subsidies: ${internetAccessibility}%\n\n`,
        `SIMULATED OUTCOME RETENTION PROJECTIONS:\n`,
        `- Baseline Dropout Rate: ${results.originalDropoutRate}%\n`,
        `- Projected Dropout Rate: ${results.newDropoutRate}%\n`,
        `- Net Dropout Reduction: -${results.projectedDropoutReduction}%\n`,
        `- Expected Students Retained: +${results.retainedStudentsCount} saved\n\n`,
        `STRATEGIC ROI ASSESSMENT:\n`,
        `- Net Budget Cost: $${results.budgetCost.toLocaleString()} / term\n`,
        `- Reclaimed Tuition Asset Yield: $${(results.retainedStudentsCount * 18000).toLocaleString()} / term\n`,
        `- Net Strategic ROI: $${results.returnOnInvestment.toLocaleString()} / term\n`,
        `- OVERALL POLICY EFFICIENCY SCORE: ${results.policyScore}/100 (Grade: ${letterGrade})\n\n`,
        `5-YEAR LONG TERM FORECAST:\n`,
        `${results.fiveYearImpact}\n\n`,
        `==================================================\n`,
        `CONFIDENTIAL STRATEGIC MEMORANDUM - Retained Revenue Division`
      ], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `EduForesight_Policy_Lab_Proposal.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* JUDGE BADGE */}
      <JudgeBadge
        sectionTitle="Policy Lab Simulation Sandbox"
        innovation="Convert administrative policy budgets into live student retention rates, calculating the immediate financial yield and net return on investment."
        complexity="Aggregates parameter adjustments dynamically across all 50 student records in client-side runtime, outputting ROI vectors."
        impact="Provides hard numbers to support scholarship allocations, mental health hiring, and commute subsidies."
        scale="Extrapolates macro school-wide retention parameters based on individual student socioeconomic data changes."
        researchBasis="Pearl's causal adjustments are mapped into a fiscal ledger, displaying how changing institutional variables alters school-wide dropout rates."
      />

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2">
            <BarChart3 className="w-7 h-7 text-yellow-400" />
            Policy Simulation Lab
          </h1>
          <p className="text-sm text-muted font-medium">Model university-wide policies, project student retention rates, and calculate the financial return on investment.</p>
        </div>
      </div>

      {/* GRID SANDBOX */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Policy Controls */}
        <div className="space-y-6">
          
          <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Policy Adjustment Levers</h3>
              <button 
                onClick={handleReset}
                className="text-[10px] font-bold text-slate-400 hover:text-white bg-white/5 px-2.5 py-1 rounded border border-white/5 cursor-pointer"
              >
                Clear Levers
              </button>
            </div>

            <div className="space-y-5">
              
              {/* Scholarship Budget Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-350">Scholarship Budget</span>
                  <span className="text-primary font-bold">${scholarshipBudget.toLocaleString()}</span>
                </div>
                <input
                  type="range" min="0" max="500000" step="25000" value={scholarshipBudget}
                  onChange={(e) => setScholarshipBudget(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block">Funds tuition fee waivers for lower family income brackets.</span>
              </div>

              {/* Attendance Policy Threshold Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-355">Attendance Compulsory Min</span>
                  <span className="text-primary font-bold">{attendancePolicy}% attendance</span>
                </div>
                <input
                  type="range" min="60" max="90" step="5" value={attendancePolicy}
                  onChange={(e) => setAttendancePolicy(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block">Mandatory attendance policy bar (forces recorded lecture reviews).</span>
              </div>

              {/* Transport Shuttle Funding Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-355">Transport Shuttle Funding</span>
                  <span className="text-primary font-bold">${transportAssistance.toLocaleString()}</span>
                </div>
                <input
                  type="range" min="0" max="150000" step="10000" value={transportAssistance}
                  onChange={(e) => setTransportAssistance(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block">Subsidizes commuter shuttles and free regional transit passes.</span>
              </div>

              {/* Mental Health Budget Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-355">Mental Health Budget</span>
                  <span className="text-primary font-bold">${mentalHealthBudget.toLocaleString()}</span>
                </div>
                <input
                  type="range" min="0" max="200000" step="10000" value={mentalHealthBudget}
                  onChange={(e) => setMentalHealthBudget(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block">Funds campus counseling hires and automated wellness apps.</span>
              </div>

              {/* Mentorship Coverage Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-355">Mentorship Network Coverage</span>
                  <span className="text-primary font-bold">{mentorshipCoverage}% coverage</span>
                </div>
                <input
                  type="range" min="0" max="100" step="5" value={mentorshipCoverage}
                  onChange={(e) => setMentorshipCoverage(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block">Proportion of student body linked to a structured peer advisor.</span>
              </div>

              {/* Internet Subsidies Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-355">Internet Accessibility Subsidies</span>
                  <span className="text-primary font-bold">{internetAccessibility}% coverage</span>
                </div>
                <input
                  type="range" min="0" max="100" step="5" value={internetAccessibility}
                  onChange={(e) => setInternetAccessibility(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] text-slate-500 block">Allocates hot-spots and subsidized packages for home connections.</span>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Output Projections & Financial Yields */}
        <div className="xl:col-span-2 space-y-6 relative">
          
          {generatingPolicyPdf && (
            <div className="absolute inset-0 bg-[#050816]/95 backdrop-blur-sm z-10 rounded-xl flex flex-col items-center justify-center text-xs font-bold text-white gap-2">
              <div className="w-6 h-6 rounded-full border-t-2 border-primary animate-spin" />
              <span>Formatting Strategic Proposal PDF...</span>
            </div>
          )}

          {/* ROI METRIC CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="glassmorphism p-4 rounded-xl border-white/5 space-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-12 h-12 bg-primary/10 rounded-full blur-lg pointer-events-none" />
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Dropout Shift</span>
              <div className="text-2xl font-black text-primary">-{results.projectedDropoutReduction}%</div>
              <p className="text-[9px] text-muted">Projected reduction</p>
            </div>

            <div className="glassmorphism p-4 rounded-xl border-white/5 space-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-12 h-12 bg-secondary/10 rounded-full blur-lg pointer-events-none" />
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Students Saved</span>
              <div className="text-2xl font-black text-secondary">+{results.retainedStudentsCount} saved</div>
              <p className="text-[9px] text-muted">Out of cohort</p>
            </div>

            <div className="glassmorphism p-4 rounded-xl border-white/5 space-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-12 h-12 bg-yellow-450/10 rounded-full blur-lg pointer-events-none" />
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Net Tuition ROI</span>
              <div className={`text-2xl font-black ${results.returnOnInvestment >= 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                ${results.returnOnInvestment.toLocaleString()}
              </div>
              <p className="text-[9px] text-muted">Net variance / term</p>
            </div>

            <div className="glassmorphism p-4 rounded-xl border-white/5 space-y-1 relative overflow-hidden flex flex-col justify-between">
              <span className="text-[9px] text-slate-400 font-bold uppercase block">Policy Rating</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white">{results.policyScore}</span>
                <span className="text-sm font-black text-primary bg-primary/10 px-1.5 rounded">{letterGrade}</span>
              </div>
              <p className="text-[9px] text-muted">Efficiency score</p>
            </div>

          </div>

          {/* TWO COLUMN CHARTS SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Before / After rate */}
            <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Dropout Rate Shift</h3>
                <p className="text-[10px] text-muted">Comparison of overall student cohort dropout probability.</p>
              </div>

              <div className="h-52 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dropoutChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="name" stroke="#64748B" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748B" fontSize={10} tickLine={false} unit="%" />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.01)' }}
                      contentStyle={{ 
                        backgroundColor: '#0F172A', 
                        borderColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        color: '#FFF',
                        fontSize: '11px'
                      }} 
                    />
                    <Bar dataKey="rate" fill="#A3FF12" name="Dropout Rate (%)">
                      {dropoutChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} opacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Program Cost vs saved value */}
            <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-4">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Financial ROI Forecast</h3>
                <p className="text-[10px] text-muted">Projected budget cost compared against retained tuition yield.</p>
              </div>

              <div className="h-52 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financialChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="name" stroke="#64748B" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748B" fontSize={10} tickLine={false} />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.01)' }}
                      contentStyle={{ 
                        backgroundColor: '#0F172A', 
                        borderColor: 'rgba(255,255,255,0.08)',
                        borderRadius: '8px',
                        color: '#FFF',
                        fontSize: '11px'
                      }} 
                    />
                    <Bar dataKey="amount" fill="#00E5FF" name="Financial Impact ($)">
                      {financialChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} opacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* POLICY AUDIT LEDGER & 5 YEAR IMPACT */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 5 Year forecast */}
            <div className="glassmorphism p-5 rounded-xl border-white/5 md:col-span-2 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                Five-Year Longitudinal Forecast
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-semibold bg-[#050816]/75 p-3.5 border border-white/5 rounded-xl">
                {results.fiveYearImpact}
              </p>
            </div>

            {/* Audit ledger */}
            <div className="glassmorphism p-5 rounded-xl border-white/5 space-y-3 flex flex-col justify-between">
              <div className="space-y-3 text-xs">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Policy Ledger</h3>
                
                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Total Program Cost:</span>
                  <span className="font-bold text-red-400">${results.budgetCost.toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Tuition Saved:</span>
                  <span className="font-bold text-primary">${(results.retainedStudentsCount * 18000).toLocaleString()}</span>
                </div>

                <div className="flex justify-between items-center py-1.5">
                  <span className="text-slate-405 font-bold text-white">Net Yield:</span>
                  <span className={`font-black ${results.returnOnInvestment >= 0 ? 'text-primary' : 'text-red-400'}`}>
                    ${results.returnOnInvestment.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleExportPolicyReport}
                className="w-full py-2 rounded-lg bg-primary hover:scale-[1.01] transition-transform text-black font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-primary/10 mt-4"
              >
                <Download className="w-4 h-4" /> Proposal Report
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
