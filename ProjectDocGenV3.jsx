import { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  bg:         "#f0f4f8",
  surface:    "#ffffff",
  surfaceAlt: "#f8fafc",
  border:     "#e2e8f0",
  borderHi:   "#cbd5e1",
  navBg:      "#1e3a5f",
  navBg2:     "#163354",
  text:       "#0f172a",
  textMid:    "#475569",
  textDim:    "#94a3b8",
  shadow:     "0 1px 3px rgba(15,23,42,0.08)",
  shadowMd:   "0 4px 12px rgba(15,23,42,0.10)",
  phase: {
    initiation: { base:"#2563eb", light:"#eff6ff", mid:"#bfdbfe", border:"#93c5fd", text:"#1d4ed8", label:"Initiation" },
    planning:   { base:"#7c3aed", light:"#f5f3ff", mid:"#ddd6fe", border:"#c4b5fd", text:"#6d28d9", label:"Planning" },
    execution:  { base:"#d97706", light:"#fffbeb", mid:"#fde68a", border:"#fcd34d", text:"#b45309", label:"Execution" },
    monitor:    { base:"#059669", light:"#ecfdf5", mid:"#a7f3d0", border:"#6ee7b7", text:"#047857", label:"Monitor & Control" },
    closure:    { base:"#dc2626", light:"#fef2f2", mid:"#fecaca", border:"#fca5a5", text:"#b91c1c", label:"Closure" },
  },
  // Top-level methodology colours
  method: {
    waterfall: { base:"#0284c7", light:"#e0f2fe", text:"#0369a1" },
    agile:     { base:"#16a34a", light:"#dcfce7", text:"#15803d" },
    hybrid:    { base:"#ea580c", light:"#fff7ed", text:"#c2410c" },
  },
  // Agile sub-framework colours
  framework: {
    scrum:   { base:"#9333ea", light:"#f3e8ff", text:"#7e22ce", border:"#c4b5fd" },
    kanban:  { base:"#0891b2", light:"#ecfeff", text:"#0e7490", border:"#a5f3fc" },
    safe:    { base:"#be185d", light:"#fdf2f8", text:"#9d174d", border:"#f9a8d4" },
  }
};

const heading = "'Plus Jakarta Sans', sans-serif";
const body    = "'Plus Jakarta Sans', sans-serif";
const mono    = "'IBM Plex Mono', monospace";

// ─────────────────────────────────────────────────────────────────────────────
// METHODOLOGY STRUCTURE
// ─────────────────────────────────────────────────────────────────────────────
// Top-level: Waterfall | Agile | Hybrid
// Agile sub-frameworks: Scrum | Kanban | SAFe
//
// When method = "agile", user selects a framework (scrum/kanban/safe)
// docKey = method + "_" + framework  e.g. "agile_scrum"

const METHODS = [
  {
    id:       "waterfall",
    label:    "Waterfall",
    icon:     "🌊",
    desc:     "Sequential phase-gate delivery with formal change control",
    frameworks: null, // no sub-frameworks
  },
  {
    id:       "agile",
    label:    "Agile",
    icon:     "🔄",
    desc:     "Iterative, value-driven delivery",
    frameworks: [
      { id:"scrum",  label:"Scrum",  icon:"🏉", desc:"Time-boxed sprints, ceremonies & defined roles (PO / SM / Dev Team)" },
      { id:"kanban", label:"Kanban", icon:"📋", desc:"Continuous flow, WIP limits & visual board management" },
      { id:"safe",   label:"SAFe",   icon:"🏢", desc:"Scaled Agile Framework for enterprise & multi-team programmes" },
    ],
  },
  {
    id:       "hybrid",
    label:    "Hybrid",
    icon:     "⚡",
    desc:     "Waterfall governance with Agile delivery embedded",
    frameworks: null,
  },
];

const PHASES = [
  { id:"initiation", label:"Initiation",       shortLabel:"Initiate", icon:"🚀", step:1 },
  { id:"planning",   label:"Planning",          shortLabel:"Plan",     icon:"🗺️", step:2 },
  { id:"execution",  label:"Execution",         shortLabel:"Execute",  icon:"⚙️", step:3 },
  { id:"monitor",    label:"Monitor & Control", shortLabel:"Monitor",  icon:"📊", step:4 },
  { id:"closure",    label:"Closure",           shortLabel:"Close",    icon:"🏁", step:5 },
];

// ─────────────────────────────────────────────────────────────────────────────
// DOCUMENT LIBRARY   key = phase → docKey (waterfall | agile_scrum | agile_kanban | agile_safe | hybrid)
// ─────────────────────────────────────────────────────────────────────────────
const DOCS = {
  initiation: {
    waterfall: [
      { id:"wf-init-01", name:"Project Charter",            icon:"📋", desc:"Formally authorises the project, defines objectives, scope, and PM authority" },
      { id:"wf-init-02", name:"Business Case",              icon:"💼", desc:"Justifies the project investment with costs, benefits, and ROI analysis" },
      { id:"wf-init-03", name:"Stakeholder Register",       icon:"👥", desc:"Identifies all stakeholders, their interest, influence, and engagement strategy" },
      { id:"wf-init-04", name:"RACI Matrix",                icon:"⚖️", desc:"Defines Responsible, Accountable, Consulted and Informed roles for key decisions" },
      { id:"wf-init-05", name:"Project Brief",              icon:"📄", desc:"High-level summary of project purpose, deliverables, and constraints" },
    ],
    agile_scrum: [
      { id:"sc-init-01", name:"Product Vision Statement",   icon:"🎯", desc:"Articulates the product goal, target users, and strategic success criteria" },
      { id:"sc-init-02", name:"Initial Product Backlog",    icon:"📋", desc:"First-pass prioritised list of epics, features, and user stories" },
      { id:"sc-init-03", name:"Scrum Team Charter",         icon:"🤝", desc:"Documents roles (PO/SM/Dev Team), norms, ceremonies, and working agreements" },
      { id:"sc-init-04", name:"Definition of Done",         icon:"🏁", desc:"Team's shared quality bar — what 'complete' means for any increment" },
      { id:"sc-init-05", name:"Definition of Ready",        icon:"✅", desc:"Criteria a user story must meet before it enters a sprint" },
      { id:"sc-init-06", name:"Stakeholder Map",            icon:"👥", desc:"Identifies product stakeholders, their goals, and how to engage them" },
    ],
    agile_kanban: [
      { id:"kn-init-01", name:"Kanban System Design",       icon:"📐", desc:"Defines board columns, WIP limits, swimlanes, and flow policies" },
      { id:"kn-init-02", name:"Service Level Agreement",    icon:"📜", desc:"Defines expected lead/cycle times and classes of service for work items" },
      { id:"kn-init-03", name:"Team Working Agreement",     icon:"🤝", desc:"Team norms, meeting cadences, escalation paths, and collaboration rules" },
      { id:"kn-init-04", name:"Stakeholder Register",       icon:"👥", desc:"Identifies who requests work, who reviews it, and who needs to be informed" },
      { id:"kn-init-05", name:"Definition of Done",         icon:"🏁", desc:"Exit criteria for each stage of the Kanban board" },
    ],
    agile_safe: [
      { id:"sf-init-01", name:"Program Vision",             icon:"🎯", desc:"Enterprise-level vision aligning multiple Agile Release Trains to business outcomes" },
      { id:"sf-init-02", name:"Program Backlog",            icon:"📋", desc:"Prioritised features and enablers for the ART, aligned to PI objectives" },
      { id:"sf-init-03", name:"ART Team Charter",           icon:"🤝", desc:"Documents roles (RTE/PO/SM), responsibilities, and ART working agreements" },
      { id:"sf-init-04", name:"Stakeholder Map",            icon:"👥", desc:"Business owners, product managers, and system architects identified and mapped" },
      { id:"sf-init-05", name:"Solution Vision",            icon:"💡", desc:"Describes the future-state solution and the value it delivers to the enterprise" },
    ],
    hybrid: [
      { id:"hy-init-01", name:"Project Charter",            icon:"📋", desc:"Formally authorises the project with scope, objectives, and PM authority" },
      { id:"hy-init-02", name:"Product Vision",             icon:"🎯", desc:"Agile-style vision anchoring the delivery team around user outcomes" },
      { id:"hy-init-03", name:"Stakeholder Register",       icon:"👥", desc:"Full stakeholder identification with influence and interest mapping" },
      { id:"hy-init-04", name:"Team Working Agreement",     icon:"🤝", desc:"Blends waterfall governance expectations with agile team norms" },
      { id:"hy-init-05", name:"RACI Matrix",                icon:"⚖️", desc:"Governance RACI for project decisions alongside agile team responsibilities" },
    ],
  },

  planning: {
    waterfall: [
      { id:"wf-plan-01", name:"Project Management Plan",    icon:"🗺️", desc:"Master plan covering scope, schedule, budget, quality, and change control" },
      { id:"wf-plan-02", name:"Work Breakdown Structure",   icon:"🌲", desc:"Hierarchical decomposition of all deliverables and work packages" },
      { id:"wf-plan-03", name:"Risk Register",              icon:"⚠️", desc:"Identifies, analyses, and plans responses for all project risks" },
      { id:"wf-plan-04", name:"Communication Plan",         icon:"📢", desc:"Defines who gets what information, when, how, and in what format" },
      { id:"wf-plan-05", name:"Resource Plan",              icon:"👤", desc:"Human and material resources needed across the project lifecycle" },
      { id:"wf-plan-06", name:"Budget Plan",                icon:"💰", desc:"Cost estimates, budget baseline, and financial tracking approach" },
      { id:"wf-plan-07", name:"Quality Management Plan",    icon:"🎖️", desc:"Quality standards, assurance activities, and control measures" },
    ],
    agile_scrum: [
      { id:"sc-plan-01", name:"Sprint 0 Plan",              icon:"🚀", desc:"Setup sprint covering environment, tooling, team onboarding, and backlog refinement" },
      { id:"sc-plan-02", name:"Release Roadmap",            icon:"🗺️", desc:"Sprint-by-sprint roadmap with feature groupings, milestones, and release gates" },
      { id:"sc-plan-03", name:"Velocity Baseline",          icon:"📈", desc:"Team capacity model and initial velocity estimate for sprint planning" },
      { id:"sc-plan-04", name:"Sprint Planning Template",   icon:"📅", desc:"Structure, agenda, and goal-setting approach for sprint planning ceremonies" },
      { id:"sc-plan-05", name:"Risk & Impediment Log",      icon:"⚠️", desc:"Pre-identified risks and known impediments before Sprint 1 begins" },
      { id:"sc-plan-06", name:"Stakeholder Comms Plan",     icon:"📢", desc:"How and when stakeholders will be updated on sprint outcomes and demos" },
    ],
    agile_kanban: [
      { id:"kn-plan-01", name:"Kanban Board Setup Guide",   icon:"📋", desc:"Column definitions, WIP limit rationale, and board configuration documentation" },
      { id:"kn-plan-02", name:"Workflow Policies",          icon:"📜", desc:"Pull policies, escalation triggers, blocked item protocols, and replenishment rules" },
      { id:"kn-plan-03", name:"Metrics & Cadence Plan",     icon:"📈", desc:"Defines which flow metrics to track (lead time, throughput, CFD) and review cadences" },
      { id:"kn-plan-04", name:"Classes of Service",         icon:"⚖️", desc:"Priority tiers (Expedite / Fixed Date / Standard / Intangible) with handling rules" },
      { id:"kn-plan-05", name:"Risk & Dependency Log",      icon:"⚠️", desc:"Known risks and upstream/downstream dependencies affecting flow" },
    ],
    agile_safe: [
      { id:"sf-plan-01", name:"PI Planning Agenda",         icon:"📅", desc:"Two-day Program Increment planning event agenda, roles, and preparation guide" },
      { id:"sf-plan-02", name:"PI Objectives",              icon:"🎯", desc:"Business and stretch objectives for the upcoming Program Increment" },
      { id:"sf-plan-03", name:"ART Iteration Plan",         icon:"🗺️", desc:"Iteration-by-iteration delivery plan across all teams in the ART" },
      { id:"sf-plan-04", name:"Risk & Dependency Board",    icon:"⚠️", desc:"ROAM log (Resolved/Owned/Accepted/Mitigated) for PI-level risks" },
      { id:"sf-plan-05", name:"Capacity Allocation Plan",   icon:"👤", desc:"Team capacity across the PI split between features, enablers, and support" },
    ],
    hybrid: [
      { id:"hy-plan-01", name:"Hybrid Project Roadmap",     icon:"🗺️", desc:"Phase-gated roadmap with agile delivery cycles embedded within waterfall phases" },
      { id:"hy-plan-02", name:"WBS + Backlog",              icon:"🌲", desc:"WBS for project management workstreams combined with product delivery backlog" },
      { id:"hy-plan-03", name:"Risk Register",              icon:"⚠️", desc:"Risk log covering project-level governance and sprint-level delivery risks" },
      { id:"hy-plan-04", name:"Resource & Capacity Plan",   icon:"👤", desc:"Blended plan for fixed-role PMs and agile delivery team capacity" },
      { id:"hy-plan-05", name:"Communication Plan",         icon:"📢", desc:"Stakeholder comms bridging waterfall reporting cadence with agile transparency" },
    ],
  },

  execution: {
    waterfall: [
      { id:"wf-exec-01", name:"Weekly Status Report",       icon:"📊", desc:"Structured weekly update covering progress, risks, issues, and next steps" },
      { id:"wf-exec-02", name:"RAID Log",                   icon:"🔍", desc:"Consolidated Risks, Assumptions, Issues, and Dependencies tracker" },
      { id:"wf-exec-03", name:"Change Request Form",        icon:"🔄", desc:"Formal request to change scope, schedule, or budget with impact assessment" },
      { id:"wf-exec-04", name:"Issue Log",                  icon:"🚨", desc:"Active issues with owner, priority, status, and resolution tracking" },
      { id:"wf-exec-05", name:"Decision Log",               icon:"📝", desc:"Record of key decisions, rationale, and who approved them" },
      { id:"wf-exec-06", name:"Meeting Minutes Template",   icon:"🗒️", desc:"Structured template for capturing actions, decisions, and attendees" },
    ],
    agile_scrum: [
      { id:"sc-exec-01", name:"Sprint Report",              icon:"📊", desc:"End-of-sprint summary: velocity, completed stories, demo outcomes, retro actions" },
      { id:"sc-exec-02", name:"Sprint Retrospective",       icon:"🪞", desc:"Structured retro: What Went Well / What Didn't / Actions / Owner" },
      { id:"sc-exec-03", name:"Daily Standup Log",          icon:"☀️", desc:"Three-question standup structure with blocker escalation protocol" },
      { id:"sc-exec-04", name:"Impediment Log",             icon:"🚧", desc:"Active blockers with owner, age, escalation path, and resolution status" },
      { id:"sc-exec-05", name:"Definition of Done Review",  icon:"✅", desc:"Sprint-level audit of DoD compliance across all completed stories" },
      { id:"sc-exec-06", name:"Stakeholder Demo Notes",     icon:"🎤", desc:"Sprint review demo outcomes, stakeholder feedback, and backlog impacts" },
    ],
    agile_kanban: [
      { id:"kn-exec-01", name:"Daily Kanban Meeting Notes", icon:"☀️", desc:"Flow-focused daily standup: blocked items, at-risk work, upstream/downstream signals" },
      { id:"kn-exec-02", name:"Blocked Item Escalation",    icon:"🚧", desc:"Formal escalation record for items blocked beyond SLA threshold" },
      { id:"kn-exec-03", name:"Flow Metrics Report",        icon:"📊", desc:"Weekly lead time, cycle time, and throughput report with trend commentary" },
      { id:"kn-exec-04", name:"Replenishment Meeting Notes",icon:"🔄", desc:"Record of work selected for the board during replenishment cadence" },
      { id:"kn-exec-05", name:"Service Delivery Review",    icon:"📋", desc:"Regular review of SLA compliance, ageing items, and policy adjustments" },
    ],
    agile_safe: [
      { id:"sf-exec-01", name:"Iteration Review Report",    icon:"📊", desc:"Per-iteration outcomes across ART teams with demo notes and accepted stories" },
      { id:"sf-exec-02", name:"Scrum of Scrums Log",        icon:"🔗", desc:"Cross-team dependency and impediment log from Scrum of Scrums ceremonies" },
      { id:"sf-exec-03", name:"ART Sync Notes",             icon:"🤝", desc:"ART-level synchronisation meeting notes covering progress, risks, and blockers" },
      { id:"sf-exec-04", name:"Impediment Escalation Log",  icon:"🚧", desc:"RTM-maintained log of impediments that cannot be resolved at team level" },
      { id:"sf-exec-05", name:"Innovation & Planning Notes",icon:"💡", desc:"IP iteration outcomes — innovation work, hardening, and PI readiness activities" },
    ],
    hybrid: [
      { id:"hy-exec-01", name:"Integrated Status Report",   icon:"📊", desc:"Combines waterfall phase status with sprint velocity and team delivery metrics" },
      { id:"hy-exec-02", name:"RAID Log",                   icon:"🔍", desc:"Consolidated tracker across governance and agile delivery workstreams" },
      { id:"hy-exec-03", name:"Sprint Report",              icon:"🔄", desc:"Agile delivery sprint report feeding into overall project status" },
      { id:"hy-exec-04", name:"Change Request Form",        icon:"📝", desc:"Formal change control for scope or phase-gate changes" },
      { id:"hy-exec-05", name:"Decision Log",               icon:"📋", desc:"Key decisions from both steering committee and delivery team ceremonies" },
    ],
  },

  monitor: {
    waterfall: [
      { id:"wf-mon-01", name:"Project Health Dashboard",    icon:"🏥", desc:"RAG-status overview of schedule, budget, scope, risk, and quality" },
      { id:"wf-mon-02", name:"KPI Report",                  icon:"📐", desc:"Key performance indicators vs targets with trend analysis" },
      { id:"wf-mon-03", name:"Budget Variance Report",      icon:"💸", desc:"Actuals vs forecast vs budget with root cause and recovery plan" },
      { id:"wf-mon-04", name:"Schedule Variance Report",    icon:"⏱️", desc:"Planned vs actual timeline with critical path and float analysis" },
      { id:"wf-mon-05", name:"Escalation Report",           icon:"🚀", desc:"Structured escalation of issues requiring senior leadership decision" },
    ],
    agile_scrum: [
      { id:"sc-mon-01", name:"Velocity Trend Report",       icon:"📈", desc:"Multi-sprint velocity analysis with forecasting and capacity signals" },
      { id:"sc-mon-02", name:"Release Burndown Report",     icon:"📉", desc:"Release-level burndown with sprint-by-sprint progress and forecast to completion" },
      { id:"sc-mon-03", name:"Product Backlog Health",      icon:"🏥", desc:"Backlog size, refinement rate, story readiness, and priority distribution" },
      { id:"sc-mon-04", name:"Sprint Review Report",        icon:"🔍", desc:"Formal sprint review outcomes report for product owners and stakeholders" },
      { id:"sc-mon-05", name:"OKR Progress Tracker",        icon:"🎯", desc:"Objectives and Key Results progress tracking across delivery cycles" },
    ],
    agile_kanban: [
      { id:"kn-mon-01", name:"Cumulative Flow Diagram",     icon:"📊", desc:"CFD narrative report showing flow efficiency, WIP trends, and bottleneck analysis" },
      { id:"kn-mon-02", name:"Lead Time Analysis Report",   icon:"⏱️", desc:"Lead and cycle time distribution, percentile analysis, and SLA compliance" },
      { id:"kn-mon-03", name:"Throughput Report",           icon:"📈", desc:"Weekly/monthly throughput trend with forecasting using Monte Carlo narrative" },
      { id:"kn-mon-04", name:"Flow Efficiency Report",      icon:"🔍", desc:"Active vs wait time ratio across the system with improvement recommendations" },
      { id:"kn-mon-05", name:"Service Delivery Review",     icon:"🏥", desc:"End-to-end service health: SLA performance, ageing items, and policy effectiveness" },
    ],
    agile_safe: [
      { id:"sf-mon-01", name:"PI Predictability Report",    icon:"📊", desc:"Planned vs actual PI objective achievement across all ART teams" },
      { id:"sf-mon-02", name:"ART Health Metrics",          icon:"🏥", desc:"Flow metrics, team health, and delivery predictability at ART level" },
      { id:"sf-mon-03", name:"Portfolio Kanban Report",     icon:"📋", desc:"Epic flow through the portfolio Kanban with WIP, lead time, and value delivery" },
      { id:"sf-mon-04", name:"Value Stream Report",         icon:"💎", desc:"Value stream performance metrics — flow time, efficiency, and business outcomes" },
    ],
    hybrid: [
      { id:"hy-mon-01", name:"Portfolio Health Report",     icon:"🏥", desc:"Blended waterfall phase-gate status with agile team delivery metrics" },
      { id:"hy-mon-02", name:"Risk Review Report",          icon:"⚠️", desc:"Monthly risk review across both governance and delivery streams" },
      { id:"hy-mon-03", name:"Budget & Velocity Review",    icon:"💸", desc:"Financial variance alongside sprint velocity to show cost-per-value delivered" },
      { id:"hy-mon-04", name:"Steering Committee Pack",     icon:"📐", desc:"Executive report combining waterfall status and agile delivery health" },
    ],
  },

  closure: {
    waterfall: [
      { id:"wf-clos-01", name:"Lessons Learned Report",     icon:"📚", desc:"Structured capture of what worked, what didn't, and recommendations for future" },
      { id:"wf-clos-02", name:"Post-Implementation Review", icon:"🔎", desc:"Formal PIR assessing delivery against original objectives and success criteria" },
      { id:"wf-clos-03", name:"Benefits Realisation Plan",  icon:"💎", desc:"Framework for tracking and measuring benefits after project closure" },
      { id:"wf-clos-04", name:"Project Handover Document",  icon:"🤲", desc:"Operational handover pack for BAU teams taking ownership" },
      { id:"wf-clos-05", name:"Project Closure Report",     icon:"🏁", desc:"Formal closure confirming all deliverables accepted and project closed" },
    ],
    agile_scrum: [
      { id:"sc-clos-01", name:"Final Sprint Retrospective", icon:"🪞", desc:"End-of-project retro: aggregated themes, top learnings, and team recommendations" },
      { id:"sc-clos-02", name:"Release Notes",              icon:"📦", desc:"Final release documentation for stakeholders and operational teams" },
      { id:"sc-clos-03", name:"Product Handover Pack",      icon:"🤲", desc:"Documentation for product owners taking on ongoing backlog management" },
      { id:"sc-clos-04", name:"Velocity & Quality Summary", icon:"📈", desc:"End-of-project delivery metrics: velocity trend, quality, and improvement story" },
      { id:"sc-clos-05", name:"Backlog Disposition Report", icon:"📋", desc:"Remaining backlog items — what is archived, carried forward, or closed" },
    ],
    agile_kanban: [
      { id:"kn-clos-01", name:"System Retrospective",       icon:"🪞", desc:"End-of-engagement review of Kanban system effectiveness and flow outcomes" },
      { id:"kn-clos-02", name:"Final Flow Metrics Report",  icon:"📊", desc:"Cumulative lead time, throughput, and flow efficiency across the engagement" },
      { id:"kn-clos-03", name:"Service Handover Document",  icon:"🤲", desc:"Documentation for teams continuing or inheriting the Kanban service" },
      { id:"kn-clos-04", name:"Lessons Learned Report",     icon:"📚", desc:"What the Kanban system revealed about the organisation's workflow and culture" },
    ],
    agile_safe: [
      { id:"sf-clos-01", name:"PI Retrospective Report",    icon:"🪞", desc:"Program Increment retrospective: what the ART learned and will change next PI" },
      { id:"sf-clos-02", name:"Solution Release Notes",     icon:"📦", desc:"Full release documentation for the solution delivered across the PI" },
      { id:"sf-clos-03", name:"Value Stream Assessment",    icon:"💎", desc:"Post-PI value stream performance vs business case and strategic objectives" },
      { id:"sf-clos-04", name:"ART Inspect & Adapt Report", icon:"🔎", desc:"Formal I&A workshop outcomes: problem statements, root causes, and improvement backlog" },
    ],
    hybrid: [
      { id:"hy-clos-01", name:"Project Closure Report",     icon:"🏁", desc:"Formal closure covering both waterfall deliverables and agile team outcomes" },
      { id:"hy-clos-02", name:"Lessons Learned Report",     icon:"📚", desc:"Combined lessons from governance, delivery, and agile ceremony perspectives" },
      { id:"hy-clos-03", name:"Benefits Realisation Plan",  icon:"💎", desc:"Post-project benefit tracking framework across the full hybrid delivery" },
      { id:"hy-clos-04", name:"Handover Documentation",     icon:"🤲", desc:"Handover for both operational (waterfall) and product (agile) streams" },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS — resolve the doc key from method + framework
// ─────────────────────────────────────────────────────────────────────────────
function getDocKey(method, framework) {
  if (method === "agile") return `agile_${framework}`;
  return method; // "waterfall" | "hybrid"
}

function getMethodColor(method, framework) {
  if (method === "agile" && framework) return C.framework[framework] || C.method.agile;
  return C.method[method] || C.method.waterfall;
}

// ─────────────────────────────────────────────────────────────────────────────
// PROMPT BUILDER
// ─────────────────────────────────────────────────────────────────────────────
function buildPrompt(docName, phase, method, framework, info) {
  const methodLabel = method === "agile"
    ? `Agile — ${framework?.charAt(0).toUpperCase() + framework?.slice(1)}`
    : method.charAt(0).toUpperCase() + method.slice(1);

  const phaseCtx = {
    initiation: "Project initiation — before planning begins. Focus on authorisation, purpose, scope definition, and stakeholder alignment.",
    planning:   "Planning phase — after initiation is complete. Focus on how work will be structured, resourced, scheduled, and executed.",
    execution:  "Active execution. Focus on progress tracking, issue management, and keeping delivery on track.",
    monitor:    "Monitor & Control. Focus on performance data, variances, trends, and corrective actions.",
    closure:    "Project closure. Focus on outcomes achieved, lessons learned, benefits realisation, and formal handover.",
  };

  const frameworkCtx = {
    scrum:  "Use Scrum terminology: Product Owner, Scrum Master, Dev Team, Sprint, Backlog, Velocity, Burndown, Retrospective, Increment.",
    kanban: "Use Kanban terminology: WIP limits, Flow, Lead Time, Cycle Time, Throughput, Classes of Service, Replenishment, CFD.",
    safe:   "Use SAFe terminology: ART, RTE, PI Planning, PI Objectives, ROAM, Value Stream, Solution Train, Program Backlog, Iterations.",
  };

  return {
    system: `You are an expert PMO consultant producing professional project management artefacts for ${info.industry || "enterprise"} environments.

You are generating a "${docName}" for the ${phase} phase using ${methodLabel} methodology.
${phaseCtx[phase]}
${framework ? frameworkCtx[framework] || "" : ""}

Rules:
- Use ## for main sections (6–8 max), ### for sub-sections where needed
- Use - for bullet points, | col | col | for tables
- Professional, executive-quality language
- Be SPECIFIC — use the project details provided below, not generic placeholders
- Include correct ${methodLabel} terminology throughout
- End with a Document Control section (Version, Author, Date, Status)
- 450–750 words of substantive content — no padding`,

    user: `Generate a complete, professional "${docName}" document.

Project Name: ${info.name || "Project Phoenix"}
Description: ${info.description || "Enterprise transformation initiative"}
Industry / Sector: ${info.industry || "Technology"}
Project Manager: ${info.pm || "Project Manager"}
Executive Sponsor: ${info.sponsor || "Executive Sponsor"}
Budget: ${info.budget || "TBC"}
Timeline: ${info.timeline || "TBC"}
Team: ${info.team || "TBC"}
Methodology: ${methodLabel}
Phase: ${phase}

Generate the full document now — professional, specific, immediately usable.`
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED UI
// ─────────────────────────────────────────────────────────────────────────────
const Badge = ({ children, color, bg, border }) => (
  <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 9px", borderRadius: 4, background: bg, color, border: `1px solid ${border || color + "40"}`, letterSpacing: 0.6, fontFamily: mono, whiteSpace: "nowrap" }}>
    {children}
  </span>
);

const FormField = ({ label, value, onChange, placeholder, span = 1 }) => (
  <div style={{ gridColumn: `span ${span}` }}>
    <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: C.textMid, letterSpacing: 0.4, marginBottom: 5, fontFamily: body }}>{label}</label>
    <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{ width: "100%", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 6, padding: "9px 11px", color: C.text, fontSize: 13, fontFamily: body, outline: "none", boxSizing: "border-box", transition: "all 0.15s" }}
      onFocus={e => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; }}
      onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }}
    />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// DOCUMENT RENDERER
// ─────────────────────────────────────────────────────────────────────────────
function DocRenderer({ content, docName, method, framework, phase }) {
  const [copied, setCopied] = useState(false);
  const pc = C.phase[phase];
  const mc = getMethodColor(method, framework);

  const copyDoc = () => {
    navigator.clipboard?.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = content.split("\n");
  const blocks = [];
  let tableBuffer = [];

  const flushTable = () => {
    if (tableBuffer.length >= 2) blocks.push({ type:"table", lines:[...tableBuffer], key:`t${blocks.length}` });
    tableBuffer = [];
  };

  lines.forEach((line, i) => {
    if (line.trim().startsWith("|")) { tableBuffer.push(line.trim()); }
    else { if (tableBuffer.length) flushTable(); blocks.push({ type:"line", content:line, key:`l${i}` }); }
  });
  if (tableBuffer.length) flushTable();

  const renderTable = (tableLines) => {
    const rows = tableLines.map(l => l.split("|").filter(c => c.trim()).map(c => c.trim()));
    if (rows.length < 2) return null;
    const headers = rows[0];
    const bodyRows = rows.slice(2).filter(r => r.length > 0 && !r.every(c => /^-+$/.test(c)));
    return (
      <div style={{ overflowX:"auto", marginBottom:16, borderRadius:8, border:`1px solid ${C.border}`, boxShadow:C.shadow }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
          <thead>
            <tr style={{ background:pc.light }}>
              {headers.map((h,i) => (
                <th key={i} style={{ padding:"9px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:pc.text, letterSpacing:0.5, fontFamily:mono, borderBottom:`1px solid ${pc.mid}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bodyRows.map((row,ri) => (
              <tr key={ri} style={{ background:ri%2===0?C.surface:C.surfaceAlt, borderBottom:`1px solid ${C.border}` }}>
                {row.map((cell,ci) => (
                  <td key={ci} style={{ padding:"8px 14px", fontSize:12, color:ci===0?C.text:C.textMid, fontFamily:ci===0?body:mono, lineHeight:1.5, fontWeight:ci===0?500:400 }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", background:C.surface }}>
      <div style={{ padding:"12px 20px", borderBottom:`1px solid ${C.border}`, background:C.surface, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0, boxShadow:"0 1px 3px rgba(15,23,42,0.05)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <Badge color={pc.text} bg={pc.light} border={pc.border}>{phase.toUpperCase()}</Badge>
          <Badge color={mc.text} bg={mc.light} border={mc.border || mc.base+"40"}>
            {method === "agile" && framework ? `AGILE · ${framework.toUpperCase()}` : method.toUpperCase()}
          </Badge>
          <span style={{ fontSize:14, fontWeight:700, color:C.text, fontFamily:heading, marginLeft:4 }}>{docName}</span>
        </div>
        <button onClick={copyDoc} style={{ background:copied?"#dcfce7":C.surface, border:`1px solid ${copied?"#16a34a":C.border}`, borderRadius:6, padding:"6px 14px", color:copied?"#15803d":C.textMid, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:body, transition:"all 0.2s", display:"flex", alignItems:"center", gap:5 }}>
          {copied ? "✓ Copied!" : "⎘ Copy"}
        </button>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"28px 32px", background:"#fafbfc" }}>
        <div style={{ maxWidth:760, margin:"0 auto" }}>
          {blocks.map(block => {
            if (block.type==="table") return <div key={block.key}>{renderTable(block.lines)}</div>;
            const line = block.content;
            const isH2 = line.startsWith("## ");
            const isH3 = line.startsWith("### ");
            const isBullet = /^\s*[-*]/.test(line);
            const clean = line.replace(/^#{1,3}\s*/,"").replace(/\*\*(.*?)\*\*/g,"$1");
            if (!clean.trim()) return <div key={block.key} style={{ height:6 }} />;
            if (isH2) return (
              <div key={block.key} style={{ marginTop:28, marginBottom:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:3, height:18, background:pc.base, borderRadius:2, flexShrink:0 }} />
                  <span style={{ fontSize:14, fontWeight:700, color:C.text, fontFamily:heading }}>{clean}</span>
                </div>
                <div style={{ height:1, background:C.border, marginTop:8 }} />
              </div>
            );
            if (isH3) return <div key={block.key} style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:heading, marginTop:14, marginBottom:5 }}>{clean}</div>;
            if (isBullet) return (
              <div key={block.key} style={{ display:"flex", gap:10, paddingLeft:4, marginBottom:4, alignItems:"flex-start" }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:pc.base, marginTop:7, flexShrink:0 }} />
                <span style={{ fontSize:13, color:C.textMid, fontFamily:body, lineHeight:1.7 }}>{clean.replace(/^\s*[-*]\s*/,"")}</span>
              </div>
            );
            return <p key={block.key} style={{ fontSize:13, color:C.textMid, fontFamily:body, lineHeight:1.8, margin:"0 0 8px" }}>{clean}</p>;
          })}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function ProjectDocGen() {
  const [method,      setMethod]      = useState("waterfall");
  const [framework,   setFramework]   = useState("scrum"); // active agile sub-framework
  const [activePhase, setActivePhase] = useState("initiation");
  const [projectInfo, setProjectInfo] = useState({ name:"", description:"", industry:"", pm:"", sponsor:"", budget:"", timeline:"", team:"" });
  const [generated,   setGenerated]   = useState({});
  const [generating,  setGenerating]  = useState(null);
  const [activeDoc,   setActiveDoc]   = useState(null);
  const [showSetup,   setShowSetup]   = useState(true);

  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap');
      @keyframes spin   { to { transform: rotate(360deg); } }
      @keyframes fadeIn { from { opacity:0; transform:translateY(5px); } to { opacity:1; transform:translateY(0); } }
      * { box-sizing: border-box; }
      body { margin: 0; background: #f0f4f8; }
      ::placeholder { color: #94a3b8; font-size: 13px; }
      ::-webkit-scrollbar { width: 5px; height: 5px; }
      ::-webkit-scrollbar-track { background: #f8fafc; }
      ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
      input:focus, textarea:focus { outline: none; }
    `;
    document.head.appendChild(s);
    return () => document.head.removeChild(s);
  }, []);

  const docKey      = getDocKey(method, framework);
  const mc          = getMethodColor(method, framework);
  const pc          = C.phase[activePhase];
  const currentDocs = DOCS[activePhase]?.[docKey] || [];
  const totalDocs   = Object.values(DOCS).flatMap(p => p[docKey] || []).length;
  const totalGenerated = Object.keys(generated).length;

  const generateDoc = async (doc) => {
    if (generating) return;
    setGenerating(doc.id);
    const { system, user } = buildPrompt(doc.name, activePhase, method, framework, projectInfo);
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, system, messages:[{ role:"user", content:user }] })
      });
      const d = await r.json();
      const content = d.content?.[0]?.text || "Error generating document.";
      setGenerated(prev => ({ ...prev, [doc.id]:content }));
      setActiveDoc({ id:doc.id, name:doc.name, content });
    } catch { setGenerated(prev => ({ ...prev, [doc.id]:"Error. Please try again." })); }
    setGenerating(null);
  };

  const openDoc  = (doc) => { const c = generated[doc.id]; if (c) setActiveDoc({ id:doc.id, name:doc.name, content:c }); };
  const updateInfo = (f) => (v) => setProjectInfo(prev => ({ ...prev, [f]:v }));

  const currentMethod = METHODS.find(m => m.id === method);

  return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", fontFamily:body, background:C.bg, color:C.text, overflow:"hidden" }}>

      {/* ═══════════════════════════════════════════════════════════════════
          TOP NAV
      ═══════════════════════════════════════════════════════════════════ */}
      <div style={{ background:`linear-gradient(135deg, ${C.navBg} 0%, ${C.navBg2} 100%)`, flexShrink:0, boxShadow:"0 2px 12px rgba(15,23,42,0.2)" }}>
        <div style={{ padding:"0 24px" }}>

          {/* Brand row */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 0 12px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:38, height:38, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.2)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:19 }}>📄</div>
              <div>
                <div style={{ fontSize:17, fontWeight:800, color:"#fff", fontFamily:heading, letterSpacing:-0.3 }}>Project Document Generator</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.45)", fontFamily:mono, letterSpacing:1.5, marginTop:1 }}>AI-POWERED · 5 PHASES · WATERFALL · AGILE (SCRUM / KANBAN / SAFe) · HYBRID</div>
              </div>
            </div>

            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              {/* Progress */}
              <div style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:20, padding:"5px 14px", display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:80, height:4, background:"rgba(255,255,255,0.15)", borderRadius:2, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${totalDocs>0?(totalGenerated/totalDocs)*100:0}%`, background:"#34d399", borderRadius:2, transition:"width 0.4s" }} />
                </div>
                <span style={{ fontSize:11, color:"rgba(255,255,255,0.7)", fontFamily:mono }}>{totalGenerated}/{totalDocs}</span>
              </div>

              {/* Top-level methodology buttons */}
              <div style={{ display:"flex", gap:3, background:"rgba(0,0,0,0.2)", borderRadius:8, padding:"3px" }}>
                {METHODS.map(m => (
                  <button key={m.id} onClick={() => setMethod(m.id)} style={{
                    background: method===m.id ? C.method[m.id]?.base || "#16a34a" : "transparent",
                    color: method===m.id ? "#fff" : "rgba(255,255,255,0.5)",
                    border:"none", borderRadius:6, padding:"5px 14px",
                    fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:body,
                    transition:"all 0.15s", display:"flex", alignItems:"center", gap:5
                  }}>{m.icon} {m.label}</button>
                ))}
              </div>

              {/* Setup toggle */}
              <button onClick={() => setShowSetup(p=>!p)} style={{ background:showSetup?"rgba(255,255,255,0.15)":"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.2)", borderRadius:7, padding:"6px 14px", color:"rgba(255,255,255,0.8)", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:body, display:"flex", alignItems:"center", gap:6 }}>
                ⚙ Project Setup
              </button>
            </div>
          </div>

          {/* ── Agile sub-framework selector (only when Agile is active) ── */}
          {method === "agile" && (
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 0 6px", borderTop:"1px solid rgba(255,255,255,0.08)" }}>
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.4)", fontFamily:mono, letterSpacing:1, marginRight:4 }}>AGILE FRAMEWORK:</span>
              {currentMethod?.frameworks?.map(fw => {
                const fwC = C.framework[fw.id];
                const isActive = framework === fw.id;
                return (
                  <button key={fw.id} onClick={() => { setFramework(fw.id); setActiveDoc(null); }} style={{
                    background: isActive ? fwC.base : "rgba(255,255,255,0.08)",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.6)",
                    border: `1px solid ${isActive ? fwC.base : "rgba(255,255,255,0.15)"}`,
                    borderRadius:6, padding:"4px 14px",
                    fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:body,
                    transition:"all 0.15s", display:"flex", alignItems:"center", gap:5
                  }}>
                    <span>{fw.icon}</span>
                    <span>{fw.label}</span>
                    {isActive && <span style={{ fontSize:9, opacity:0.8 }}>✓</span>}
                  </button>
                );
              })}
              <span style={{ fontSize:11, color:"rgba(255,255,255,0.25)", fontFamily:body, marginLeft:8, fontStyle:"italic" }}>
                {currentMethod?.frameworks?.find(f=>f.id===framework)?.desc}
              </span>
            </div>
          )}

          {/* Phase stepper */}
          <div style={{ display:"flex", gap:0, borderTop: method==="agile" ? "none" : "1px solid rgba(255,255,255,0.06)", marginTop: method==="agile" ? 0 : 0 }}>
            {PHASES.map((ph,idx) => {
              const phC = C.phase[ph.id];
              const isActive = activePhase === ph.id;
              const docs = DOCS[ph.id]?.[docKey] || [];
              const genCount = docs.filter(d => generated[d.id]).length;
              return (
                <button key={ph.id} onClick={() => setActivePhase(ph.id)} style={{ background:"none", border:"none", cursor:"pointer", padding:"10px 20px 0", display:"flex", flexDirection:"column", alignItems:"center", gap:6, borderBottom:isActive?`3px solid ${phC.base}`:"3px solid transparent", opacity:isActive?1:0.5, transition:"all 0.15s" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                    <div style={{ width:22, height:22, borderRadius:"50%", background:isActive?phC.base:"rgba(255,255,255,0.15)", border:`2px solid ${isActive?phC.base:"rgba(255,255,255,0.2)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:800, color:"#fff", fontFamily:mono, flexShrink:0 }}>{ph.step}</div>
                    <span style={{ fontSize:13, fontWeight:600, color:"#fff", fontFamily:body, whiteSpace:"nowrap" }}>{ph.label}</span>
                    {genCount>0 && <span style={{ fontSize:10, color:"#34d399", fontFamily:mono }}>({genCount}/{docs.length})</span>}
                  </div>
                  <div style={{ width:"100%", height:2, background:"rgba(255,255,255,0.08)", borderRadius:1, overflow:"hidden", marginBottom:0 }}>
                    {genCount>0 && <div style={{ height:"100%", width:`${(genCount/docs.length)*100}%`, background:phC.base, borderRadius:1 }} />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project setup panel */}
      {showSetup && (
        <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"16px 24px", flexShrink:0, boxShadow:"0 2px 6px rgba(15,23,42,0.04)", animation:"fadeIn 0.2s ease" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
            <div style={{ width:3, height:16, background:"#2563eb", borderRadius:2 }} />
            <span style={{ fontSize:12, fontWeight:700, color:C.text, fontFamily:heading }}>Project Details</span>
            <span style={{ fontSize:11, color:C.textDim, fontFamily:body }}>— personalises every generated document</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr 1fr", gap:10 }}>
            <FormField label="Project Name"    value={projectInfo.name}        onChange={updateInfo("name")}        placeholder="e.g. Oracle ERP Migration Phase 2" />
            <FormField label="Industry"        value={projectInfo.industry}    onChange={updateInfo("industry")}    placeholder="e.g. Financial Services" />
            <FormField label="Project Manager" value={projectInfo.pm}          onChange={updateInfo("pm")}          placeholder="e.g. Sarah Thompson" />
            <FormField label="Exec Sponsor"    value={projectInfo.sponsor}     onChange={updateInfo("sponsor")}     placeholder="e.g. James Whitfield" />
            <FormField label="Budget"          value={projectInfo.budget}      onChange={updateInfo("budget")}      placeholder="e.g. £2.4M" />
            <FormField label="Timeline"        value={projectInfo.timeline}    onChange={updateInfo("timeline")}    placeholder="e.g. Jan–Dec 2026" />
            <FormField label="Team Size"       value={projectInfo.team}        onChange={updateInfo("team")}        placeholder="e.g. 12 people" />
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          WORKSPACE
      ═══════════════════════════════════════════════════════════════════ */}
      <div style={{ flex:1, display:"flex", overflow:"hidden" }}>

        {/* Sidebar */}
        <div style={{ width:300, background:C.surface, borderRight:`1px solid ${C.border}`, display:"flex", flexDirection:"column", flexShrink:0 }}>
          <div style={{ padding:"14px 16px 12px", borderBottom:`1px solid ${C.border}` }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:pc.light, border:`1px solid ${pc.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>
                {PHASES.find(p=>p.id===activePhase)?.icon}
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:C.text, fontFamily:heading }}>{pc.label}</div>
                <div style={{ fontSize:10, color:C.textMid, fontFamily:mono }}>{currentDocs.filter(d=>generated[d.id]).length} of {currentDocs.length} generated</div>
              </div>
              <Badge color={mc.text} bg={mc.light} border={mc.border||mc.base+"40"}>
                {method==="agile"?framework?.toUpperCase():method.toUpperCase()}
              </Badge>
            </div>

            <button
              onClick={async () => { for (const doc of currentDocs) if (!generated[doc.id]) await generateDoc(doc); }}
              disabled={!!generating}
              style={{ width:"100%", background:generating?C.bg:pc.base, border:"none", borderRadius:8, padding:"10px", color:generating?C.textDim:"#fff", fontSize:12, fontWeight:700, cursor:generating?"not-allowed":"pointer", fontFamily:body, transition:"all 0.15s", boxShadow:generating?"none":`0 2px 8px ${pc.base}40`, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
              {generating
                ? <><div style={{ width:12, height:12, border:`2px solid rgba(255,255,255,0.3)`, borderTop:"2px solid #fff", borderRadius:"50%", animation:"spin 0.7s linear infinite" }} /> Generating…</>
                : <>⚡ Generate All {pc.label} Docs</>}
            </button>
          </div>

          <div style={{ flex:1, overflowY:"auto", padding:"8px" }}>
            {currentDocs.length === 0 ? (
              <div style={{ padding:"24px 16px", textAlign:"center", color:C.textDim, fontSize:12, fontFamily:body }}>
                No documents defined for this combination yet.
              </div>
            ) : currentDocs.map(doc => {
              const isGen     = !!generated[doc.id];
              const isLoading = generating === doc.id;
              const isOpen    = activeDoc?.id === doc.id;
              return (
                <div key={doc.id}
                  onClick={() => isLoading ? null : isGen ? openDoc(doc) : generateDoc(doc)}
                  style={{ padding:"10px 12px", borderRadius:8, marginBottom:3, cursor:isLoading?"not-allowed":"pointer", background:isOpen?pc.light:isGen?C.surfaceAlt:C.surface, border:`1px solid ${isOpen?pc.border:C.border}`, transition:"all 0.15s", animation:isGen?"fadeIn 0.3s ease":"none", boxShadow:isOpen?`0 0 0 2px ${pc.base}30`:"none" }}
                  onMouseOver={e => { if (!isOpen&&!isLoading) { e.currentTarget.style.background=pc.light; e.currentTarget.style.borderColor=pc.border; } }}
                  onMouseOut={e => { if (!isOpen) { e.currentTarget.style.background=isGen?C.surfaceAlt:C.surface; e.currentTarget.style.borderColor=C.border; } }}
                >
                  <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                    <span style={{ fontSize:18, flexShrink:0, opacity:isGen?1:0.35, marginTop:1 }}>{doc.icon}</span>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                        <span style={{ fontSize:12, fontWeight:600, color:isOpen?pc.text:isGen?C.text:C.textMid, fontFamily:body, lineHeight:1.3 }}>{doc.name}</span>
                        {isGen && !isOpen && <span style={{ color:"#16a34a", fontSize:12 }}>✓</span>}
                        {isLoading && <div style={{ width:11, height:11, border:`2px solid ${C.border}`, borderTop:`2px solid ${pc.base}`, borderRadius:"50%", animation:"spin 0.7s linear infinite", flexShrink:0 }} />}
                      </div>
                      <div style={{ fontSize:10.5, color:C.textDim, fontFamily:body, lineHeight:1.4 }}>{doc.desc}</div>
                    </div>
                  </div>
                  {!isGen && !isLoading && (
                    <div style={{ marginTop:6, textAlign:"right" }}>
                      <span style={{ fontSize:10, color:pc.base, fontFamily:mono, fontWeight:600 }}>Generate →</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Document viewer */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          {activeDoc ? (
            <DocRenderer content={activeDoc.content} docName={activeDoc.name} method={method} framework={framework} phase={activePhase} />
          ) : (
            <div style={{ flex:1, overflowY:"auto", padding:"40px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:28, background:C.bg }}>

              <div style={{ textAlign:"center", maxWidth:520 }}>
                <div style={{ width:72, height:72, background:C.surface, border:`2px solid ${C.border}`, borderRadius:20, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, margin:"0 auto 20px", boxShadow:C.shadowMd }}>📄</div>
                <div style={{ fontSize:24, fontWeight:800, color:C.text, fontFamily:heading, letterSpacing:-0.5, marginBottom:10 }}>Select a document to generate</div>
                <div style={{ fontSize:13, color:C.textMid, fontFamily:body, lineHeight:1.7 }}>Pick your methodology and framework above, fill in your project details, then click any document on the left — or hit <strong style={{ color:C.text }}>"Generate All"</strong> to build the full phase pack.</div>
              </div>

              {/* Methodology overview */}
              <div style={{ width:"100%", maxWidth:660 }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.textMid, letterSpacing:1, fontFamily:mono, marginBottom:10 }}>METHODOLOGY STRUCTURE</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
                  {METHODS.map(m => {
                    const mC = C.method[m.id] || C.method.agile;
                    const isAct = method===m.id;
                    return (
                      <div key={m.id} onClick={() => setMethod(m.id)} style={{ background:isAct?mC.light:C.surface, border:`2px solid ${isAct?mC.base:C.border}`, borderRadius:12, padding:"14px", cursor:"pointer", transition:"all 0.15s", boxShadow:isAct?`0 3px 10px ${mC.base}20`:C.shadow }}>
                        <div style={{ fontSize:22, marginBottom:6 }}>{m.icon}</div>
                        <div style={{ fontSize:13, fontWeight:700, color:isAct?mC.text:C.text, fontFamily:body }}>{m.label}</div>
                        <div style={{ fontSize:11, color:C.textDim, fontFamily:body, marginTop:3, lineHeight:1.5 }}>{m.desc}</div>
                        {m.frameworks && (
                          <div style={{ marginTop:10, display:"flex", gap:4, flexWrap:"wrap" }}>
                            {m.frameworks.map(fw => {
                              const fwC = C.framework[fw.id];
                              return (
                                <span key={fw.id} onClick={e => { e.stopPropagation(); setMethod("agile"); setFramework(fw.id); }} style={{ fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:4, background:fwC.light, color:fwC.text, border:`1px solid ${fwC.border}`, cursor:"pointer", fontFamily:mono }}>
                                  {fw.icon} {fw.label}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Phase cards */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:10, width:"100%", maxWidth:660 }}>
                {PHASES.map(ph => {
                  const phC = C.phase[ph.id];
                  const docs = DOCS[ph.id]?.[docKey] || [];
                  const gen  = docs.filter(d=>generated[d.id]).length;
                  const isAct = activePhase===ph.id;
                  return (
                    <div key={ph.id} onClick={() => setActivePhase(ph.id)} style={{ background:isAct?phC.light:C.surface, border:`2px solid ${isAct?phC.base:C.border}`, borderRadius:12, padding:"14px 10px", textAlign:"center", cursor:"pointer", transition:"all 0.15s", boxShadow:isAct?`0 4px 12px ${phC.base}25`:C.shadow }}>
                      <div style={{ fontSize:22, marginBottom:6 }}>{ph.icon}</div>
                      <div style={{ fontSize:11, fontWeight:700, color:isAct?phC.text:C.text, fontFamily:body }}>{ph.shortLabel}</div>
                      <div style={{ fontSize:10, color:C.textDim, fontFamily:mono, marginTop:3 }}>{docs.length} docs</div>
                      {gen>0 && <div style={{ marginTop:7, height:3, background:C.border, borderRadius:2, overflow:"hidden" }}><div style={{ height:"100%", width:`${(gen/docs.length)*100}%`, background:phC.base }} /></div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
