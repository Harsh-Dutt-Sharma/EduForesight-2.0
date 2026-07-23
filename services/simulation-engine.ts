import { Student } from '../data/mock-students';

export interface RiskAnalysis {
  riskScore: number;
  status: 'Stable' | 'At Risk' | 'Critical';
  explanation: {
    summary: string;
    riskFactors: string[];
    confidence: number;
    expectedImprovement: string;
    policyImpact: string;
  };
  recommendations: {
    institution: string;
    student: string;
    parent: string;
  };
}

// 1. Calculate Student Risk incorporating all 12 parameters
export function calculateStudentRisk(student: Student, overrides?: Partial<Student>): RiskAnalysis {
  const s = { ...student, ...overrides };

  let risk = 0;

  // 1. Attendance (Weight: 25%)
  if (s.attendance < 60) {
    risk += 25;
  } else if (s.attendance < 75) {
    risk += 18;
  } else if (s.attendance < 85) {
    risk += 10;
  } else if (s.attendance > 95) {
    risk -= 5;
  }

  // 2. Academic Performance - Assignments & CGPA (Weight: 25%)
  const academicScore = (s.assignments * 0.4) + ((s.cgpa / 4.0) * 100 * 0.6);
  if (academicScore < 50) {
    risk += 25;
  } else if (academicScore < 65) {
    risk += 18;
  } else if (academicScore < 80) {
    risk += 8;
  } else if (academicScore > 90) {
    risk -= 5;
  }

  // 3. Socioeconomic & Financial Stress (Weight: 15%)
  const financialNeed = s.familyIncome < 25000 && s.scholarship < 50;
  const moderateNeed = s.familyIncome < 40000 && s.scholarship < 30;
  if (financialNeed) {
    risk += 15;
  } else if (moderateNeed) {
    risk += 10;
  } else if (s.familyIncome > 80000) {
    risk -= 3;
  }

  // 4. Mental Health (Weight: 10%)
  if (s.mentalHealthScore <= 3) {
    risk += 12;
  } else if (s.mentalHealthScore <= 5) {
    risk += 8;
  } else if (s.mentalHealthScore >= 8) {
    risk -= 3;
  }

  // 5. Environmental/Logistics - Transport & Internet (Weight: 10%)
  if (!s.internetAccess) {
    risk += 6;
  }
  if (s.transportDistance > 20) {
    risk += 6;
  } else if (s.transportDistance > 10) {
    risk += 3;
  }

  // 6. Social Isolation & Engagement - Club, Library, Study Hours (Weight: 10%)
  const engagement = (s.clubParticipation ? 30 : 0) + (s.libraryVisits * 2.5) + (s.studyHours * 1.2);
  if (engagement < 15) {
    risk += 10;
  } else if (engagement < 30) {
    risk += 6;
  } else if (engagement > 60) {
    risk -= 4;
  }

  // 7. Support System (Mentorship) (Weight: 5%)
  if (!s.mentorship) {
    risk += 5;
  } else {
    risk -= 2;
  }

  // Base adjustments based on parental education
  if (s.parentEducation === 'None') {
    risk += 4;
  } else if (s.parentEducation === 'PhD') {
    risk -= 2;
  }

  // Add a small deterministic seed to student ID to maintain realistic variability
  const idNum = parseInt(s.id.split('-')[1]) || 0;
  const seed = (idNum % 7) - 3; // -3 to +3
  risk += seed;

  // Clamp risk score
  const finalRisk = Math.max(2, Math.min(98, Math.round(risk)));

  let status: 'Stable' | 'At Risk' | 'Critical' = 'Stable';
  if (finalRisk >= 70) {
    status = 'Critical';
  } else if (finalRisk >= 40) {
    status = 'At Risk';
  }

  // Generate dynamic contextual explanations
  const riskFactors: string[] = [];
  if (s.attendance < 75) riskFactors.push(`Critical attendance level (${s.attendance}%) leading to core course detachment.`);
  if (academicScore < 60) riskFactors.push(`Decline in academic deliverables (CGPA: ${s.cgpa.toFixed(2)}, Assignments: ${s.assignments}%).`);
  if (s.familyIncome < 25000 && s.scholarship < 50) riskFactors.push(`High financial vulnerability due to low household income ($${s.familyIncome.toLocaleString()}/yr) and insufficient scholarship coverage.`);
  if (s.mentalHealthScore <= 4) riskFactors.push(`Elevated emotional exhaustion and low well-being index (Score: ${s.mentalHealthScore}/10).`);
  if (!s.internetAccess) riskFactors.push(`Lack of stable internet access inhibiting digital courseware engagement.`);
  if (s.transportDistance > 20) riskFactors.push(`Extreme daily commute distance (${s.transportDistance}km) inducing physical fatigue.`);
  if (!s.mentorship) riskFactors.push(`Absence of structured institutional mentorship.`);
  if (s.libraryVisits < 4 && !s.clubParticipation) riskFactors.push(`Low institutional belonging and social isolation markers.`);

  if (riskFactors.length === 0) {
    riskFactors.push("No significant high-risk triggers detected. Keep monitoring standard engagement levels.");
  }

  // Expected improvements
  let expectedImprovement = "No active interventions require updates.";
  if (finalRisk >= 40) {
    const mainFactor = riskFactors[0] || "";
    if (mainFactor.includes("attendance") || mainFactor.includes("commute")) {
      expectedImprovement = "Providing transport subsidies and hybrid lecture options can decrease risk by 15-20%.";
    } else if (mainFactor.includes("financial") || mainFactor.includes("income")) {
      expectedImprovement = "Allocating an emergency financial grant or increasing scholarship by 25% is projected to lower risk by 22%.";
    } else if (mainFactor.includes("academic") || mainFactor.includes("deliverables")) {
      expectedImprovement = "Enrolling the student in peer-tutoring and reducing self-study hours mismatch is projected to lower risk by 18%.";
    } else {
      expectedImprovement = "Assigning a peer mentor and scheduling 3 counseling sessions is projected to improve retention likelihood by 25%.";
    }
  } else {
    expectedImprovement = "Risk remains below threshold. Standard academic advisory is sufficient.";
  }

  // AI Summary generator
  let summary = "";
  if (status === 'Critical') {
    summary = `${s.name} presents a critical dropout risk (${finalRisk}% probability). The primary vector of vulnerability is a cascading failure chain driven by ${s.attendance < 70 ? 'poor class attendance' : ''} ${s.familyIncome < 25000 ? 'compounded by severe financial stress' : ''} ${s.mentalHealthScore <= 3 ? 'and mental exhaustion' : ''}. Immediate high-touch institutional contact is recommended.`;
  } else if (status === 'At Risk') {
    summary = `${s.name} is in the at-risk zone (${finalRisk}% risk). Early warning signs indicate active disengagement, primarily triggered by ${s.assignments < 70 ? 'missed assignments' : 'socio-logistic bottlenecks'}. Corrective academic counseling will stabilize performance.`;
  } else {
    summary = `${s.name} maintains a healthy trajectory (${finalRisk}% risk score) with consistent academic deliverables and high attendance. No immediate clinical interventions are required.`;
  }

  // Institutional Recommendations
  let instRec = "Maintain regular updates on course portals.";
  let studRec = "Continue current study habits and attend club sessions.";
  let parentRec = "Ensure stable study routines at home.";

  if (status === 'Critical' || status === 'At Risk') {
    if (s.attendance < 75) {
      instRec = "Initiate an academic amnesty review. Assign a designated counselor to review commute/work constraints.";
      studRec = "Schedule weekly check-ins with course lecturers and set up mobile lecture notifications.";
      parentRec = "Participate in an advisory call with the Dean of Students to review attendance recovery steps.";
    } else if (s.familyIncome < 30000) {
      instRec = "Fast-track approval for the emergency student stipend program and provide free campus meal voucher access.";
      studRec = "Apply for the Work-Study program (up to 10 hours/week on campus) to offset living expenses.";
      parentRec = "Submit tax documentation to the Financial Aid office for a special circumstances scholarship recalculation.";
    } else if (s.mentalHealthScore <= 4) {
      instRec = "Coordinate direct scheduling with the university health center for an introductory wellness session.";
      studRec = "Connect with the Student Support Network and utilize the wellness relaxation suites.";
      parentRec = "Provide home-based emotional support while avoiding high-pressure academic grading discussions.";
    } else {
      instRec = "Assign an academic peer mentor in their major and provide access to the department study lab.";
      studRec = "Attend the bi-weekly math/coding study groups and utilize library tutor rooms.";
      parentRec = "Support study consistency by allocating 15 hours of quiet study environment per week.";
    }
  }

  return {
    riskScore: finalRisk,
    status,
    explanation: {
      summary,
      riskFactors,
      confidence: Math.round(92 - (finalRisk / 10)),
      expectedImprovement,
      policyImpact: status === 'Critical' ? "High impact on retention index (+1.4% school-wide)" : "Maintains course level pass rates."
    },
    recommendations: {
      institution: instRec,
      student: studRec,
      parent: parentRec
    }
  };
}

// 2. AI Decision Explanation (Credit-Attribution Simulation)
export function generateAIExplanation(student: Student, overrides: Partial<Student>): string {
  const baseline = calculateStudentRisk(student).riskScore;
  const simulated = calculateStudentRisk(student, overrides).riskScore;
  const delta = baseline - simulated;

  if (delta === 0) {
    return `The current simulation overrides result in no net change to the retention risk. The student remains at a ${simulated}% dropout probability. Adjust sliders to model potential intervention pathways.`;
  }

  const direction = delta > 0 ? "decreased" : "increased";
  const absDelta = Math.abs(delta);

  // Run sub-simulations to attribute credit for changes
  const attenRisk = calculateStudentRisk(student, { attendance: overrides.attendance }).riskScore;
  const gradeRisk = calculateStudentRisk(student, { cgpa: overrides.cgpa, assignments: overrides.assignments }).riskScore;
  const finRisk = calculateStudentRisk(student, { familyIncome: overrides.familyIncome, scholarship: overrides.scholarship }).riskScore;
  const wellRisk = calculateStudentRisk(student, { mentalHealthScore: overrides.mentalHealthScore, mentorship: overrides.mentorship, clubParticipation: overrides.clubParticipation }).riskScore;

  const attenCont = Math.max(0, baseline - attenRisk);
  const gradeCont = Math.max(0, baseline - gradeRisk);
  const finCont = Math.max(0, baseline - finRisk);
  const wellCont = Math.max(0, baseline - wellRisk);

  const totalCont = attenCont + gradeCont + finCont + wellCont || 1;
  const attenPct = Math.round((attenCont / totalCont) * 100);
  const gradePct = Math.round((gradeCont / totalCont) * 100);
  const finPct = Math.round((finCont / totalCont) * 100);
  const wellPct = Math.round((wellCont / totalCont) * 100);

  let explanationStr = `Risk ${direction} by ${absDelta}% because of simulated parameter adjustments. `;

  if (overrides.attendance && overrides.attendance !== student.attendance) {
    explanationStr += `Attendance changes (${student.attendance}% ➔ ${overrides.attendance}%) accounted for ${attenPct}% of the variance. `;
  }
  if (overrides.cgpa !== student.cgpa || overrides.assignments !== student.assignments) {
    explanationStr += `Academic upgrades (GPA & Assignments) drove ${gradePct}% of the simulated vector shifts. `;
  }
  if (overrides.scholarship !== student.scholarship) {
    explanationStr += `Financial aid adjustments contributed ${finPct}% of the overall improvement. `;
  }
  if (overrides.mentalHealthScore !== student.mentalHealthScore || overrides.mentorship !== student.mentorship) {
    explanationStr += `Wellness and support factors accounted for ${wellPct}% of the shift. `;
  }

  explanationStr += `Historical profiles with similar intervention alignments showed a ${Math.round(absDelta * 1.4 + 10)}% higher retention probability. `;
  
  // Best combo selection
  let combo = "Tutoring + Attendance Recovery";
  if (student.familyIncome < 30000 && student.scholarship < 50) {
    combo = "Scholarship + Mentorship";
  } else if (student.mentalHealthScore <= 4) {
    combo = "Counseling + Peer Support Groups";
  } else if (student.attendance < 75) {
    combo = "Transport Grant + Lecture Capture";
  }

  explanationStr += `Most effective target recommendation: ${combo}. Confidence: ${Math.round(95 - (simulated * 0.1))}%.`;

  return explanationStr;
}

// 3. Compare Scenarios
export interface InterventionScenario {
  name: string;
  riskScore: number;
  improvement: number;
  confidence: number;
  recommendedAction: string;
}

export interface FutureScenariosV2 {
  currentPath: InterventionScenario;
  academicIntervention: InterventionScenario;
  financialIntervention: InterventionScenario;
  wellnessIntervention: InterventionScenario;
  completeIntervention: InterventionScenario;
}

export function simulateFuturesV2(student: Student): FutureScenariosV2 {
  const currentRisk = calculateStudentRisk(student).riskScore;

  // 1. Academic focus
  const riskAcad = calculateStudentRisk(student, {
    attendance: Math.max(student.attendance, 94),
    studyHours: Math.max(student.studyHours, 16),
    assignments: Math.max(student.assignments, 85),
    cgpa: Math.min(4.0, Number((student.cgpa + 0.35).toFixed(2)))
  }).riskScore;

  // 2. Financial focus
  const riskFin = calculateStudentRisk(student, {
    scholarship: Math.min(student.scholarship + 40, 100),
    internetAccess: true,
    familyIncome: student.familyIncome + 15000,
    transportDistance: Math.max(1, Math.round(student.transportDistance * 0.4))
  }).riskScore;

  // 3. Wellness focus
  const riskWell = calculateStudentRisk(student, {
    mentalHealthScore: Math.min(student.mentalHealthScore + 3, 10),
    mentorship: true,
    clubParticipation: true,
    libraryVisits: Math.max(student.libraryVisits, 10)
  }).riskScore;

  // 4. Complete focus
  const riskComp = calculateStudentRisk(student, {
    attendance: Math.max(student.attendance, 95),
    studyHours: Math.max(student.studyHours, 18),
    assignments: Math.max(student.assignments, 90),
    cgpa: Math.min(4.0, Number((student.cgpa + 0.55).toFixed(2))),
    scholarship: Math.max(student.scholarship, 80),
    internetAccess: true,
    transportDistance: 2,
    mentalHealthScore: Math.min(student.mentalHealthScore + 4, 10),
    mentorship: true,
    clubParticipation: true,
    libraryVisits: Math.max(student.libraryVisits, 14)
  }).riskScore;

  return {
    currentPath: {
      name: "Current Path",
      riskScore: currentRisk,
      improvement: 0,
      confidence: Math.round(92 - (currentRisk * 0.1)),
      recommendedAction: "Maintain standard monitoring and existing academic advisor schedule."
    },
    academicIntervention: {
      name: "Academic Intervention",
      riskScore: riskAcad,
      improvement: Math.max(0, currentRisk - riskAcad),
      confidence: Math.round(94 - (riskAcad * 0.08)),
      recommendedAction: "Enroll in peer-assisted study sessions (PASS), review lecture recordings, and assign a departmental tutor."
    },
    financialIntervention: {
      name: "Financial Intervention",
      riskScore: riskFin,
      improvement: Math.max(0, currentRisk - riskFin),
      confidence: Math.round(93 - (riskFin * 0.09)),
      recommendedAction: "Disburse high-need emergency tuition grant, issue campus transit card, and provide mobile Wi-Fi hot-spot."
    },
    wellnessIntervention: {
      name: "Wellness Intervention",
      riskScore: riskWell,
      improvement: Math.max(0, currentRisk - riskWell),
      confidence: Math.round(95 - (riskWell * 0.07)),
      recommendedAction: "Schedule 3 wellness clinic counseling sessions, assign a senior student mentor, and join an academic interest club."
    },
    completeIntervention: {
      name: "Complete Intervention",
      riskScore: riskComp,
      improvement: Math.max(0, currentRisk - riskComp),
      confidence: Math.round(96 - (riskComp * 0.05)),
      recommendedAction: "Fast-track combined scholarship support + peer tutoring enrollment + wellness check-ins + transport pass subsidy."
    }
  };
}

// Maintain old function for layout compatibility
export interface FutureScenarios {
  current: number;
  futureA: number;
  futureB: number;
  futureC: number;
}
export function simulateFutures(student: Student): FutureScenarios {
  const v2 = simulateFuturesV2(student);
  return {
    current: v2.currentPath.riskScore,
    futureA: v2.academicIntervention.riskScore,
    futureB: v2.financialIntervention.riskScore,
    futureC: v2.wellnessIntervention.riskScore
  };
}

// 4. interactive DAG failure chain breaker data
export interface FailureChainNode {
  id: string;
  label: string;
  probability: number;
  status: 'active' | 'warning' | 'dormant';
  details: {
    cause: string;
    impact: string;
    evidence: string;
    institutionAction: string;
    studentAction: string;
    parentAction: string;
    policyRecommendation: string;
    expectedImprovement: string;
  };
}

export function generateFailureChain(student: Student): FailureChainNode[] {
  const rAnalysis = calculateStudentRisk(student);
  const rs = rAnalysis.riskScore;

  // Conditional Probabilities
  const pFinancial = Math.max(10, Math.min(95, Math.round(
    100 - (student.familyIncome / 1000) + (100 - student.scholarship) * 0.4
  )));

  const pAttendance = Math.max(10, Math.min(95, Math.round(
    (100 - student.attendance) * 1.5 + (student.transportDistance > 15 ? 20 : 0) + (pFinancial > 60 ? 15 : 0)
  )));

  const pAnxiety = Math.max(10, Math.min(95, Math.round(
    (10 - student.mentalHealthScore) * 8 + (pAttendance > 60 ? 20 : 0) + (student.studyHours < 8 ? 15 : 0)
  )));

  const pConfidence = Math.max(10, Math.min(95, Math.round(
    (100 - student.assignments) * 1.2 + (4.0 - student.cgpa) * 20 + (pAnxiety > 60 ? 15 : 0)
  )));

  const pIsolation = Math.max(5, Math.min(95, Math.round(
    (10 - student.mentalHealthScore) * 5 + (!student.clubParticipation ? 30 : 0) + (student.libraryVisits < 4 ? 20 : 0)
  )));

  const pDropout = rs;

  const nodes = [
    {
      label: "Financial Stress",
      prob: pFinancial,
      cause: `Household annual income ($${student.familyIncome.toLocaleString()}) combined with scholarship level (${student.scholarship}%) creates high financial pressure.`,
      impact: "Forces student to seek off-campus employment, reducing available time for lecture attendance, peer-bonding, and quiet studying.",
      evidence: `Family income is $${student.familyIncome.toLocaleString()}/yr (Threshold: $35,000) and scholarship is ${student.scholarship}% coverage.`,
      instAct: "Fast-track approval for emergency stipend grants and offer a 10-hour/week on-campus work-study role.",
      studAct: "Submit a request to the financial aid advisory board for a payment deferment plan.",
      parAct: "Compile and present updated financial hardship certificates to the Dean of Students office.",
      policy: "Develop an automated scholarship buffer that triggers immediately when family income falls below the median index.",
      imp: "Resolving this node breaks the downstream commute/work constraints, reducing dropout risk by 18%."
    },
    {
      label: "Attendance Drop",
      prob: pAttendance,
      cause: `Attendance is registered at ${student.attendance}%. Commuter distance (${student.transportDistance}km) and financial part-time work induce exhaustion.`,
      impact: "Creates immediate informational gaps in course syllabus, missed lab work, and disqualifies student from final exam slots.",
      evidence: `Class attendance is ${student.attendance}% (Minimum requirement: 75%). Commute distance is ${student.transportDistance}km.`,
      instAct: "Send automatic counseling calendar links. Grant access to recorded hybrid lectures.",
      studAct: "Coordinate ride-sharing paths with peers and configure calendar alarms for early lectures.",
      parAct: "Validate morning transport routines and secure quiet home space for hybrid class viewing.",
      policy: "Mandate recorded lecture capture and hybrid streaming access for all long-distance commuters.",
      imp: "Halting attendance drop resolves information gaps, projected to lower dropout risk by 22%."
    },
    {
      label: "Academic Anxiety",
      prob: pAnxiety,
      cause: `High emotional stress index (Mental health: ${student.mentalHealthScore}/10) coupled with exam pressure creates performance anxiety.`,
      impact: "Leads to academic procrastination, testing avoidance, and sleep cycle disruptions, creating a negative feedback loop.",
      evidence: `Mental health well-being score is ${student.mentalHealthScore}/10 (Severe distress threshold: <=4/10).`,
      instAct: "Book an introductory intake interview with wellness counselors and adjust exam scheduling.",
      studAct: "Participate in bi-weekly mindfulness counseling sessions and implement time-blocked schedules.",
      parAct: "Provide emotional support at home while removing pressure around letter grades.",
      policy: "Integrate student wellness days in the syllabus and sponsor free 24/7 telehealth counseling platforms.",
      imp: "Managing anxiety stabilizes emotional baseline, lowering dropout risk by 15%."
    },
    {
      label: "Confidence Loss",
      prob: pConfidence,
      cause: `Low assignment grades (${student.assignments}%) and cumulative GPA (${student.cgpa}) diminish self-efficacy.`,
      impact: "Student retreats from speaking in class or asking questions, avoiding tutor clinics due to fear of academic inadequacy.",
      evidence: `Current CGPA is ${student.cgpa.toFixed(2)} (Warning threshold: <2.50) and assignment average is ${student.assignments}%.`,
      instAct: "Assign a peer mentor in their specific major and invite them to department study sessions.",
      studAct: "Book two weekly slots at the student writing/programming lab for homework reviews.",
      parAct: "Reinforce learning gains and effort, focusing on technical recovery rather than final scoring.",
      policy: "Allow first-semester introductory courses to be graded on a pass/fail basis to foster confidence.",
      imp: "Restoring academic confidence improves course deliverables, lowering dropout risk by 20%."
    },
    {
      label: "Isolation",
      prob: pIsolation,
      cause: `No club memberships (${student.clubParticipation ? 'Yes' : 'No'}), low library visits (${student.libraryVisits}/mo) and high commute induce detachment.`,
      impact: "Leaves student without a peer safety net to share study notes, discuss syllabus questions, or alleviate emotional stress.",
      evidence: `Club membership is ${student.clubParticipation ? 'Active' : 'Inactive'}, library visits are ${student.libraryVisits} times/mo (Cohort mean: 12).`,
      instAct: "Auto-enroll student in department mixers and assign a student ambassador to invite them to club events.",
      studAct: "Join at least one student organization and attend weekly peer study cell meetings.",
      parAct: "Support student attendance at weekend campus events and university residential mixers.",
      policy: "Form freshman study cohorts where students are pre-sorted into collaborative learning groups.",
      imp: "Breaking isolation builds a peer safety net, projected to reduce voluntary withdrawal by 12%."
    },
    {
      label: "Dropout",
      prob: pDropout,
      cause: `Cumulative escalation across financial ($${student.familyIncome.toLocaleString()}), attendance (${student.attendance}%), and social isolation channels.`,
      impact: "Student withdraws permanently, incurring debt without degree credentials, while the institution suffers attrition loss.",
      evidence: `Composite simulated dropout likelihood is ${rs}% (Critical risk standard is >=70%).`,
      instAct: "Convene an emergency retention review panel. Create a customized recovery contract signed by the Dean.",
      studAct: "Schedule an advisory meeting to review options for a structured leave of absence or part-time pace.",
      parAct: "Meet with academic coordinators to sign off on the custom retention recovery plan.",
      policy: "Run real-time predictive dashboard alerts that flag the major coordinators when composite risk crosses 65%.",
      imp: "Applying a comprehensive retention intervention package decreases dropout risk by ${Math.max(25, rs - 10)}%."
    }
  ];

  return nodes.map((n, idx) => {
    let nodeStatus: 'active' | 'warning' | 'dormant' = 'dormant';
    if (n.prob >= 70) {
      nodeStatus = 'active';
    } else if (n.prob >= 40) {
      nodeStatus = 'warning';
    }

    return {
      id: `chain-node-${idx + 1}`,
      label: n.label,
      probability: n.prob,
      status: nodeStatus,
      details: {
        cause: n.cause,
        impact: n.impact,
        evidence: n.evidence,
        institutionAction: n.instAct,
        studentAction: n.studAct,
        parentAction: n.parAct,
        policyRecommendation: n.policy,
        expectedImprovement: n.imp
      }
    };
  });
}

// 5. Policy Lab Simulation Engine
export interface PolicySimulationInput {
  scholarshipBudget: number;      // USD Budget ($0 - $500,000)
  attendancePolicy: number;      // compulsory attendance minimum percentage (60 - 90)
  transportAssistance: number;    // USD Budget ($0 - $150,000)
  mentalHealthBudget: number;     // USD Budget ($0 - $200,000)
  mentorshipCoverage: number;     // percentage coverage (0 - 100)
  internetAccessibility: number;  // percentage coverage (0 - 100)
}

export interface PolicySimulationResult {
  projectedDropoutReduction: number; // overall rate reduction e.g. 18.5%
  originalDropoutRate: number;      // original dropout rate e.g. 24.2%
  newDropoutRate: number;           // new dropout rate e.g. 11.4%
  budgetCost: number;               // total program budget cost
  returnOnInvestment: number;       // tuition dollar saved minus program cost
  retainedStudentsCount: number;    // students count saved
  fiveYearImpact: string;           // long term projected impact text
  policyScore: number;              // 0-100 score rating
}

export function runPolicySimulation(
  students: Student[],
  input: PolicySimulationInput
): PolicySimulationResult {
  let initialCriticalCount = 0;
  let initialAtRiskCount = 0;
  let simulatedCriticalCount = 0;
  let simulatedAtRiskCount = 0;

  // 1. Identify low income count for scholarship calculations
  const lowerIncomeCount = students.filter(s => s.familyIncome < 40000).length || 1;
  const commuterCount = students.filter(s => s.transportDistance > 12).length || 1;

  students.forEach((s) => {
    const orig = calculateStudentRisk(s);
    if (orig.status === 'Critical') initialCriticalCount++;
    if (orig.status === 'At Risk') initialAtRiskCount++;

    // Apply policy modifications based on admin sandboxing parameters
    const simOverrides: Partial<Student> = {};

    // Scholarship Budget distribution
    if (input.scholarshipBudget > 0 && s.familyIncome < 40000) {
      // Allocate proportional scholarship
      const addScholarship = Math.min(100, Math.round((input.scholarshipBudget / lowerIncomeCount) / 180));
      simOverrides.scholarship = Math.min(s.scholarship + addScholarship, 100);
      simOverrides.mentalHealthScore = Math.min(s.mentalHealthScore + 1, 10);
    }

    // Attendance Policy threshold
    if (input.attendancePolicy > 60) {
      // Forcing attendance minimum increases attendance but might stress commuters
      const attendanceGains = Math.round((input.attendancePolicy - 60) * 0.4);
      simOverrides.attendance = Math.min(s.attendance + attendanceGains, 100);
    }

    // Transport Assistance allocation
    if (input.transportAssistance > 0 && s.transportDistance > 12) {
      // Reduces commute friction
      const transportSubsidyEffect = Math.min(15, Math.round((input.transportAssistance / commuterCount) / 50));
      simOverrides.transportDistance = Math.max(1, s.transportDistance - Math.round(transportSubsidyEffect * 0.8));
      simOverrides.attendance = Math.min((simOverrides.attendance || s.attendance) + 5, 100);
    }

    // Mental Health Budget
    if (input.mentalHealthBudget > 0) {
      // Direct wellness improvements
      const mentalGains = Math.min(3, Math.round(input.mentalHealthBudget / 50000));
      simOverrides.mentalHealthScore = Math.min(s.mentalHealthScore + mentalGains, 10);
      simOverrides.studyHours = Math.min(s.studyHours + 2, 30);
    }

    // Mentorship Coverage (probability based check)
    if (input.mentorshipCoverage > 0) {
      const idNum = parseInt(s.id.split('-')[1]) || 0;
      // Deterministic check to match the coverage %
      if ((idNum % 100) < input.mentorshipCoverage) {
        simOverrides.mentorship = true;
        simOverrides.cgpa = Math.min(s.cgpa + 0.20, 4.0);
        simOverrides.assignments = Math.min(s.assignments + 5, 100);
      }
    }

    // Internet Accessibility (probability based check)
    if (input.internetAccessibility > 0) {
      const idNum = parseInt(s.id.split('-')[1]) || 0;
      if ((idNum % 100) < input.internetAccessibility) {
        simOverrides.internetAccess = true;
        simOverrides.assignments = Math.min((simOverrides.assignments || s.assignments) + 4, 100);
      }
    }

    const sim = calculateStudentRisk(s, simOverrides);
    if (sim.status === 'Critical') simulatedCriticalCount++;
    if (sim.status === 'At Risk') simulatedAtRiskCount++;
  });

  // Dropout Count expectations
  const originalDropoutCount = (initialCriticalCount * 0.75) + (initialAtRiskCount * 0.30) + ((students.length - initialCriticalCount - initialAtRiskCount) * 0.03);
  const simulatedDropoutCount = (simulatedCriticalCount * 0.75) + (simulatedAtRiskCount * 0.30) + ((students.length - simulatedCriticalCount - simulatedAtRiskCount) * 0.03);

  const originalDropoutRate = (originalDropoutCount / students.length) * 100;
  const newDropoutRate = (simulatedDropoutCount / students.length) * 100;
  const reduction = originalDropoutCount > 0 
    ? ((originalDropoutCount - simulatedDropoutCount) / originalDropoutCount) * 100 
    : 0;

  const retainedCount = Math.round(originalDropoutCount - simulatedDropoutCount);

  // Budget calculations (matches actual inputs directly)
  const budgetCost = input.scholarshipBudget + 
                     input.transportAssistance + 
                     input.mentalHealthBudget + 
                     (input.mentorshipCoverage * 1200) + 
                     (input.internetAccessibility * 500) +
                     Math.max(0, (input.attendancePolicy - 70) * 1500); // Admin overhead for attendance policies

  // Tuition average yield $18,000 per student
  const yieldROI = retainedCount * 18000;
  const netROI = yieldROI - budgetCost;

  // Calculate Policy Score (A grade out of 100)
  // Higher score for higher retention reduction, efficient spending, and positive ROI
  let baseScore = 60 + (reduction * 0.8);
  if (netROI > 0) baseScore += 10;
  if (budgetCost > 300000) baseScore -= 8; // cost penalty
  if (input.attendancePolicy > 85 && input.transportAssistance === 0) baseScore -= 10; // strict penalty without travel support
  if (input.mentalHealthBudget > 50000 && input.mentorshipCoverage > 50) baseScore += 5; // wellness integration bonus
  const policyScore = Math.max(15, Math.min(99, Math.round(baseScore)));

  const fiveYearCount = retainedCount * 5;
  const fiveYearSavings = netROI * 5;
  const fiveYearImpact = `Over the next 5 years, this policy suite is projected to save ${fiveYearCount} students from dropouts, reclaiming $${(fiveYearCount * 18000).toLocaleString()} in gross tuition assets and generating $${fiveYearSavings.toLocaleString()} in net administrative value.`;

  return {
    projectedDropoutReduction: Math.round(reduction * 10) / 10,
    originalDropoutRate: Math.round(originalDropoutRate * 10) / 10,
    newDropoutRate: Math.round(newDropoutRate * 10) / 10,
    budgetCost,
    returnOnInvestment: netROI,
    retainedStudentsCount: retainedCount,
    fiveYearImpact,
    policyScore
  };
}
