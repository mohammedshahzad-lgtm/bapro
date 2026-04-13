// ============================================
// BA Pro - Placeholder Content & Data
// ============================================

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  subCapabilities: { title: string; description: string }[];
  whyContent: string[];
  pullQuote: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  serviceTag: string;
  serviceSlug: string;
  client: string;
  industry: string;
  duration: string;
  summary: string;
  keyMetric: string;
  challenge: string[];
  approach: string[];
  results: { value: string; label: string }[];
  qualitativeOutcome: string;
  testimonial?: { quote: string; name: string; role: string };
  image: string;
}

export interface InsightPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export interface TeamMember {
  name: string;
  title: string;
  image: string;
  linkedin: string;
}

export interface Stat {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 50, suffix: "+", prefix: "", label: "Projects Delivered" },
  { value: 98, suffix: "%", prefix: "", label: "Client Satisfaction" },
  { value: 12, suffix: "+", prefix: "", label: "Years Experience" },
  { value: 2, suffix: "M+", prefix: "\u00A3", label: "Client Savings" },
];

export const services: Service[] = [
  // ── Tier 1: Core Services ──────────────────────────────────────────
  {
    slug: "requirements-engineering-human-agent-systems",
    title: "Requirements Engineering for Human-Agent Systems",
    shortDescription:
      "Define what the agent does, what the human does, and where the handoffs live -- before you write a single line of code.",
    longDescription:
      "Enterprises are commissioning agent-based systems but writing requirements the same way they always have -- as if a human will execute every step. Agent systems need a fundamentally different requirements approach: you must specify tool access, decision boundaries, escalation triggers, data permissions, and failure modes that traditional requirements documents never address.",
    icon: "clipboard-check",
    subCapabilities: [
      { title: "Agent Capability Mapping", description: "Define what each agent can do, must not do, and must escalate -- translated into structured requirement sets that engineering teams can build against." },
      { title: "Human-Agent Interaction Design", description: "Specify the handoff points, approval gates, and override mechanisms between human workers and agent systems, documented as testable acceptance criteria." },
      { title: "Tool and Data Access Requirements", description: "Catalogue which tools, APIs, and data sources an agent needs, with explicit permission boundaries and audit requirements for each." },
      { title: "Failure Mode and Rollback Specification", description: "Define what happens when the agent encounters ambiguity, errors, or edge cases -- including fallback behaviours, alerting rules, and human escalation paths." },
      { title: "Requirements Validation Workshops", description: "Facilitated sessions with business stakeholders, engineers, and compliance teams to pressure-test agent requirements before development begins." },
    ],
    whyContent: [
      "Requirements engineering is BA Pro's foundational discipline. This service extends that expertise into the new problem space of agent systems, where the same rigour around clarity, testability, and stakeholder alignment applies -- but the subject matter is fundamentally different from traditional software.",
      "The cost of a misunderstood requirement in an agent system is not just rework -- it is uncontrolled automation that breaks trust. Getting agent requirements right the first time is not a nice-to-have. It is the difference between an agent that delivers value and one that gets switched off after a week.",
    ],
    pullQuote: "Teams skip the requirements work, and the result is agents that either do too little or too much.",
  },
  {
    slug: "process-optimisation-agent-readiness",
    title: "Process Optimisation and Agent-Readiness Assessment",
    shortDescription:
      "Fix the process before you automate it -- otherwise you are just scaling dysfunction faster.",
    longDescription:
      "Companies want to deploy agents into existing workflows, but those workflows were designed for humans navigating fragmented systems with tribal knowledge and manual workarounds. Agents cannot operate in ambiguous, undocumented processes. They need clean inputs, structured decision logic, and well-defined system interfaces.",
    icon: "arrows-spin",
    subCapabilities: [
      { title: "Process Mining and Documentation", description: "Map current-state workflows to expose undocumented steps, manual workarounds, tribal knowledge dependencies, and system fragmentation -- the hidden complexity that blocks agent deployment." },
      { title: "Agent-Readiness Scoring", description: "Assess each process against a structured rubric covering data availability, decision logic clarity, system integration maturity, exception frequency, and regulatory constraints." },
      { title: "Process Remediation Roadmap", description: "For processes that score below agent-ready, deliver a prioritised remediation plan: what to standardise, what to digitise, what to retire, and in what order." },
      { title: "Automation Opportunity Sizing", description: "Quantify the value of agent deployment per process -- not just cost savings but capacity unlocked, speed improvements, and new capabilities enabled." },
      { title: "Legacy System Integration Assessment", description: "Evaluate whether existing systems can expose the APIs, data feeds, and event hooks that agents require, or whether middleware, modernisation, or replacement is needed first." },
    ],
    whyContent: [
      "Process optimisation is a core BA Pro service. This evolution adds a specific lens: preparing processes not just for efficiency, but for agent compatibility. The analytical rigour is identical; the evaluation criteria are updated for an agent-enabled world.",
      "Legacy process debt and system fragmentation are the primary blockers to agent adoption, and most organisations underestimate how much remediation is required. We help you see the gap clearly before you invest in automation that cannot succeed.",
    ],
    pullQuote: "You cannot deploy agents into processes that were designed for humans navigating chaos with tribal knowledge.",
  },
  {
    slug: "stakeholder-alignment-ai-operating-models",
    title: "Stakeholder Alignment for AI Operating Models",
    shortDescription:
      "Get executives, managers, and frontline teams aligned on how humans and agents will work together -- before resistance kills your initiative.",
    longDescription:
      "Change management is the number one challenge in enterprise AI adoption. Agents do not just change the tool someone uses -- they change the nature of the work itself. Roles shift, decision rights move, performance metrics need rewriting, and career paths become uncertain. Without deliberate alignment, agent initiatives die from organisational resistance, not technical failure.",
    icon: "users",
    subCapabilities: [
      { title: "AI Operating Model Design", description: "Facilitate cross-functional sessions to define the target operating model -- which roles evolve, which new roles emerge, where agents sit in the org structure, and how accountability flows." },
      { title: "Role Impact Analysis", description: "For each affected role, document what changes and build transition plans that are honest about the disruption without catastrophising." },
      { title: "Executive Alignment Workshops", description: "Structured sessions with C-suite and VP-level leaders to build shared understanding of agent capabilities, limitations, investment requirements, and realistic timelines." },
      { title: "Middle Management Enablement", description: "Targeted programme for the layer most disrupted and least supported -- managers who must supervise human-agent hybrid teams without precedent or training." },
      { title: "Communication and Change Playbooks", description: "Templated but customisable communication plans, FAQ documents, and feedback mechanisms for rolling out agent systems to the broader organisation." },
    ],
    whyContent: [
      "Stakeholder alignment has always been a BA Pro strength. The new dimension is applying that expertise to a uniquely disruptive technology shift where the stakes are higher and the fear is more visceral than previous transformations.",
      "Every agent initiative we have seen stall had the same root cause: the technology was ready but the organisation was not. Alignment is not a soft skill -- it is the hard prerequisite for agent adoption that actually sticks.",
    ],
    pullQuote: "Agent initiatives die from organisational resistance, not technical failure.",
  },
  {
    slug: "ba-practice-building-agent-era",
    title: "BA Practice Building for the Agent Era",
    shortDescription:
      "Build an internal BA capability that can operate at the intersection of business strategy and agent-era technology.",
    longDescription:
      "AI adoption is far more technical than enterprises expected. MCP, CLIs, tool-use patterns, token economics -- these are not concepts most business analysts understand, and they are not concepts most engineers can translate into business terms. Enterprises need BAs who can bridge this gap, but the talent does not exist at scale.",
    icon: "building",
    subCapabilities: [
      { title: "BA Capability Assessment", description: "Evaluate the current BA team's skills, tools, methods, and organisational positioning against the demands of agent-era projects. Identify gaps honestly." },
      { title: "Agent-Era BA Curriculum Design", description: "Build a tailored training programme covering agent system concepts, prompt engineering for requirements elicitation, token economics literacy, and human-agent process design." },
      { title: "BA Operating Model Redesign", description: "Restructure how the BA function operates -- where it sits, who it reports to, how it engages with engineering and data teams, and what its deliverables look like." },
      { title: "Methods and Templates Refresh", description: "Update the BA team's standard artefacts -- requirements templates, process maps, user stories, acceptance criteria frameworks -- to incorporate agent-specific dimensions." },
      { title: "Embedded Coaching", description: "BA Pro analysts work alongside internal BAs on live agent projects, transferring skills through doing rather than just training." },
    ],
    whyContent: [
      "This is a direct evolution of BA Pro's existing Practice Building service. BA Pro has always helped organisations build better BA capabilities; this version ensures those capabilities remain relevant as the nature of business analysis fundamentally shifts.",
      "Internal BA teams need to be retrained and restructured for a world where their primary subject matter is human-agent workflows, not just human-software interactions. We bring the curriculum, the coaching, and the operating model to make that transition real.",
    ],
    pullQuote: "The best consulting engagement is the one that makes the consultant unnecessary -- even in the agent era.",
  },
  // ── Tier 2: AI & Agent Advisory ────────────────────────────────────
  {
    slug: "agent-economics-compute-governance",
    title: "Agent Economics and Compute Governance",
    shortDescription:
      "Build the business case, budget model, and governance framework so your agent investments survive the CFO's scrutiny.",
    longDescription:
      "Enterprises are discovering that agent systems consume significant compute resources, and without governance, costs scale unpredictably. CIOs and CFOs need frameworks for evaluating which agent use cases deserve compute budget, how to measure ROI on token spend, and how to prevent runaway costs. This is the 'shark tank for compute' -- and most organisations have no structured way to run it.",
    icon: "rocket",
    subCapabilities: [
      { title: "Agent Use-Case Prioritisation Framework", description: "Build a structured evaluation model that scores proposed agent use cases on value delivered per unit of compute consumed." },
      { title: "Token and Compute Budget Modelling", description: "Develop forecasting models for agent operating costs based on usage patterns, model selection, task complexity, and scaling projections." },
      { title: "Compute Governance Design", description: "Establish review boards, budget owners, approval workflows, and usage dashboards for managing agent compute spend as an ongoing operational cost." },
      { title: "Vendor Cost Benchmarking", description: "Analyse model provider pricing, self-hosted vs. API trade-offs, and multi-provider strategies to optimise cost without sacrificing capability." },
      { title: "Value Realisation Tracking", description: "Design the measurement framework that connects agent compute spending to business outcomes -- revenue generated, capacity freed, errors prevented." },
    ],
    whyContent: [
      "Business case development and benefits realisation have always been core BA activities. Agent economics is the new domain where those skills apply -- the analytical rigour of building a defensible business case is identical, but the subject matter requires updated domain knowledge that BA Pro brings.",
      "Without compute governance, agent programmes either run out of budget or run out of executive trust. We help you build the financial discipline that lets agent investments scale with confidence.",
    ],
    pullQuote: "Most organisations have no structured way to run the shark tank for compute budget.",
  },
  {
    slug: "agent-ready-architecture-integration",
    title: "Agent-Ready Architecture and Integration Design",
    shortDescription:
      "Untangle your systems so agents can actually use them -- without a three-year platform rewrite.",
    longDescription:
      "Agents need to interact with enterprise systems, but those systems were built for human users navigating GUIs, not for agents calling APIs. Enterprises face a painful prerequisite: their systems must expose structured interfaces before agents can operate. At the same time, companies are demanding vendor-agnostic, headless architectures and worrying about interoperability across multiple agent platforms.",
    icon: "arrows-spin",
    subCapabilities: [
      { title: "System Integration Audit", description: "Catalogue existing systems, their current integration capabilities, and their readiness for agent interaction. Identify the critical gaps." },
      { title: "Headless Architecture Roadmap", description: "Design a pragmatic, phased plan for exposing system capabilities as agent-compatible interfaces -- prioritised by which systems agents need first." },
      { title: "MCP and Interoperability Strategy", description: "Advise on emerging standards and design integration approaches that minimise vendor lock-in." },
      { title: "Integration Pattern Library", description: "Deliver reusable patterns for common agent-system interactions: data retrieval, record creation, approval workflows, and event-triggered actions." },
      { title: "Vendor-Agnostic Agent Platform Evaluation", description: "Evaluate agent platforms and orchestration tools against your specific system landscape, compliance requirements, and interoperability needs." },
    ],
    whyContent: [
      "BA Pro's Requirements Engineering and Digital Transformation practices have always required deep understanding of system landscapes and integration challenges. This service applies that same analytical approach to a specific, urgent problem: making enterprise systems agent-compatible without betting everything on a single vendor or a multi-year rewrite.",
      "Standardisation paralysis is real -- everyone knows the systems need to change, but nobody knows where to start. We bring the structured assessment and pragmatic roadmap that turns analysis into action.",
    ],
    pullQuote: "Your systems were built for humans navigating GUIs, not agents calling APIs.",
  },
  {
    slug: "agent-workflow-design-orchestration",
    title: "Agent Workflow Design and Orchestration Planning",
    shortDescription:
      "Design the workflows where agents and humans collaborate -- before you discover the failure modes in production.",
    longDescription:
      "Enterprises are moving from chat-based AI to agents that execute multi-step work using tools. But designing an agent workflow is fundamentally different from designing a human workflow or a traditional automation. You must define what tools the agent accesses, in what sequence, with what decision logic, under what constraints, with what human checkpoints, and what happens when something goes wrong.",
    icon: "clipboard-check",
    subCapabilities: [
      { title: "Agent Workflow Mapping", description: "Design end-to-end workflows that specify agent actions, tool usage sequences, decision logic, human intervention points, and exception handling paths." },
      { title: "Guardrail and Constraint Design", description: "Define the boundaries within which agents operate: data access limits, action permissions, spending authorities, escalation triggers, and hard stops." },
      { title: "Multi-Agent Orchestration Design", description: "For complex processes requiring multiple specialised agents, design the coordination model: which agent does what, how they communicate, and how conflicts are resolved." },
      { title: "Human-in-the-Loop Pattern Design", description: "Specify where humans must review, approve, or override agent actions -- calibrated to risk level, not defaulting to extremes." },
      { title: "Agent Workflow Testing Strategy", description: "Define how agent workflows will be validated before production: test scenarios, edge cases, adversarial inputs, and acceptance criteria." },
    ],
    whyContent: [
      "Workflow design is what business analysts do. This service takes BA Pro's core competency -- understanding how work flows through an organisation, where decisions are made, and where things break -- and applies it to the new challenge of human-agent collaboration.",
      "Most organisations either over-constrain agents, making them useless, or under-constrain them, making them dangerous. We design the balanced workflows that deliver real value while maintaining control.",
    ],
    pullQuote: "Most organisations either over-constrain agents or under-constrain them. Both fail.",
  },
  {
    slug: "ai-adoption-readiness-skills-gap",
    title: "AI Adoption Readiness and Skills Gap Programme",
    shortDescription:
      "Close the gap between what your people know today and what agent-era operations demand -- practically, not theoretically.",
    longDescription:
      "AI is creating more work, not less. Teams are busier than ever, yet the skills they need are shifting underneath them. The concepts required to operate in an agent-enabled enterprise -- tool use, prompt engineering, token economics, MCP, API literacy -- are deeply unfamiliar to most business professionals. Enterprises need practical, role-specific enablement, not generic AI awareness workshops.",
    icon: "users",
    subCapabilities: [
      { title: "Skills Gap Assessment", description: "Evaluate current workforce capabilities against the specific demands of the organisation's agent strategy. Map gaps by role, function, and seniority." },
      { title: "Role-Specific Learning Paths", description: "Design tailored enablement programmes for distinct audiences: executives, managers, analysts, and operational staff." },
      { title: "Practical Workshops", description: "Hands-on sessions where participants work with actual agent systems relevant to their roles -- not abstract demos but guided exercises using real processes." },
      { title: "AI Literacy Curriculum", description: "Demystify core concepts -- what agents are, how they use tools, what tokens cost, why system integration matters -- in business language, not engineering jargon." },
      { title: "Ongoing Enablement Retainer", description: "Quarterly skill refreshes, new capability briefings, and updated learning materials to prevent skills from going stale." },
    ],
    whyContent: [
      "BA Pro has always operated at the intersection of business and technology, translating complex technical concepts into actionable business understanding. This service extends that translation capability into the agent era.",
      "Generic AI awareness training does not close the skills gap. Role-specific, practical enablement tied to real agent initiatives does. We design programmes that make people genuinely capable, not just vaguely informed.",
    ],
    pullQuote: "The skills gap is not about awareness. It is about capability.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-requirements-churn",
    title: "How a Fintech Startup Reduced Requirements Churn by 40% in 8 Weeks",
    serviceTag: "Requirements Engineering for Human-Agent Systems",
    serviceSlug: "requirements-engineering-human-agent-systems",
    client: "A Series B Fintech Startup",
    industry: "Financial Services",
    duration: "8 weeks",
    summary:
      "A fast-growing fintech was burning through development cycles rebuilding features that were specified incorrectly. We restructured their requirements process and trained their team to capture testable specifications from day one.",
    keyMetric: "40% reduction in requirements churn",
    challenge: [
      "The client was experiencing significant requirements churn, with over 35% of user stories being rewritten after sprint planning. Development teams were frustrated, product managers were overwhelmed, and the business was losing confidence in the engineering organisation's ability to deliver.",
      "Root cause analysis revealed that requirements were being written in isolation by product managers, with minimal stakeholder input and no structured validation before entering the development pipeline.",
    ],
    approach: [
      "We introduced a structured requirements engineering framework that included collaborative story mapping sessions, acceptance criteria workshops, and a lightweight review process before stories entered the backlog.",
      "Over 8 weeks, we facilitated 12 workshops with cross-functional teams, trained 6 product managers in requirements elicitation techniques, and established a requirements quality checklist that could be applied in under 10 minutes per story.",
    ],
    results: [
      { value: "40%", label: "Less requirements churn" },
      { value: "3x", label: "Faster story approval" },
      { value: "8", label: "Weeks to measurable impact" },
    ],
    qualitativeOutcome:
      "Beyond the metrics, the team reported a significant improvement in cross-functional collaboration. Developers felt heard earlier in the process, and product managers had greater confidence in the clarity of their specifications.",
    testimonial: {
      quote: "BA Pro transformed how our team approaches requirements. We shipped the right product the first time -- not the third.",
      name: "Sarah Chen",
      role: "VP of Product, Series B Fintech",
    },
    image: "/placeholder-case-study-1.jpg",
  },
  {
    slug: "retail-scope-creep",
    title: "Turning 18 Months of Scope Creep into a Clear 90-Day Delivery Plan",
    serviceTag: "Process Optimisation and Agent-Readiness",
    serviceSlug: "process-optimisation-agent-readiness",
    client: "A National Retail Chain",
    industry: "Retail",
    duration: "12 weeks",
    summary:
      "A major retail platform rebuild had been in progress for 18 months with no clear end in sight. We cut through the complexity, reprioritised the backlog, and delivered a focused 90-day plan.",
    keyMetric: "18 months of drift resolved in 12 weeks",
    challenge: [
      "The client had been attempting to rebuild their e-commerce platform for 18 months. What started as a six-month project had ballooned as stakeholders continuously added requirements, changed priorities, and debated architectural decisions.",
      "By the time we were engaged, the team had 400+ backlog items with no clear prioritisation, three competing roadmaps from different business units, and development velocity had dropped by 60%.",
    ],
    approach: [
      "We conducted a rapid diagnostic over the first two weeks, mapping all stakeholders, cataloguing the existing backlog, and identifying the core business capabilities that needed to ship for the platform to deliver value.",
      "Using a structured prioritisation framework, we reduced the backlog from 400+ items to 85 essential stories, aligned three business units around a single roadmap, and created a 90-day delivery plan with clear milestones and governance checkpoints.",
    ],
    results: [
      { value: "78%", label: "Backlog reduction" },
      { value: "90", label: "Day delivery plan" },
      { value: "3", label: "Business units aligned" },
    ],
    qualitativeOutcome:
      "The project was successfully delivered within the 90-day window. The CTO later described the intervention as 'the turning point that saved a seven-figure investment.'",
    image: "/placeholder-case-study-2.jpg",
  },
  {
    slug: "healthcare-stakeholder-alignment",
    title: "Aligning 12 Stakeholder Groups for a National Healthcare Programme",
    serviceTag: "Stakeholder Alignment for AI Operating Models",
    serviceSlug: "stakeholder-alignment-ai-operating-models",
    client: "A Government Health Agency",
    industry: "Healthcare",
    duration: "16 weeks",
    summary:
      "A national digital health programme was stalled due to competing priorities across 12 stakeholder groups. We facilitated alignment and created a governance framework that kept the programme on track.",
    keyMetric: "12 stakeholder groups aligned in 16 weeks",
    challenge: [
      "The programme involved 12 distinct stakeholder groups across clinical, operational, and technical domains. Each group had different priorities, different success criteria, and different levels of engagement with the programme.",
      "Previous attempts at alignment had resulted in superficial agreement that broke down as soon as implementation decisions needed to be made.",
    ],
    approach: [
      "We designed a multi-layered engagement strategy that addressed each stakeholder group's specific concerns while building toward a shared programme vision.",
      "Our approach included individual stakeholder interviews, group workshops with structured decision-making protocols, and a governance framework that created clear escalation paths for competing priorities.",
    ],
    results: [
      { value: "12", label: "Groups aligned" },
      { value: "100%", label: "Milestone adherence" },
      { value: "16", label: "Weeks to alignment" },
    ],
    qualitativeOutcome:
      "The programme progressed to successful delivery with no further stakeholder-related delays. The governance framework was subsequently adopted as a template for future programmes.",
    testimonial: {
      quote: "We'd been going in circles for months. BA Pro gave us a process that actually produced decisions -- and decisions that stuck.",
      name: "Dr. James Okonkwo",
      role: "Programme Director, Digital Health",
    },
    image: "/placeholder-case-study-3.jpg",
  },
  {
    slug: "insurance-digital-transformation",
    title: "Defining a Digital-First Operating Model for a Mid-Size Insurer",
    serviceTag: "Agent-Ready Architecture and Integration",
    serviceSlug: "agent-ready-architecture-integration",
    client: "A Mid-Size Insurance Company",
    industry: "Insurance",
    duration: "10 weeks",
    summary:
      "A traditional insurer wanted to modernise but didn't know where to start. We assessed their readiness, defined their vision, and created a phased transformation roadmap.",
    keyMetric: "Roadmap delivered in 10 weeks, first value in 60 days",
    challenge: [
      "The client knew they needed to modernise but had no clear definition of what 'digital transformation' meant for their business. Previous consulting engagements had produced ambitious strategy documents that sat on shelves.",
      "Legacy systems, risk-averse culture, and a lack of internal digital capability were significant barriers.",
    ],
    approach: [
      "We started with a no-nonsense readiness assessment that gave leadership an honest picture of their starting point. Then we facilitated vision workshops that translated abstract digital ambitions into specific, measurable business outcomes.",
      "The resulting roadmap was structured around quick wins that could be delivered in 60 days, building momentum and credibility for larger transformational initiatives.",
    ],
    results: [
      { value: "60", label: "Days to first value" },
      { value: "10", label: "Week engagement" },
      { value: "\u00A3400K", label: "First-year savings identified" },
    ],
    qualitativeOutcome:
      "The client successfully implemented three quick-win initiatives within the first 60 days, building internal confidence for the larger transformation programme.",
    image: "/placeholder-case-study-4.jpg",
  },
  {
    slug: "bank-ba-practice",
    title: "Building a BA Centre of Excellence from Scratch at a Major Bank",
    serviceTag: "BA Practice Building for the Agent Era",
    serviceSlug: "ba-practice-building-agent-era",
    client: "A Top-20 UK Bank",
    industry: "Banking",
    duration: "6 months",
    summary:
      "A major bank had no formal BA function. We designed, recruited, and established a 15-person BA Centre of Excellence that now operates independently.",
    keyMetric: "15-person CoE operational in 6 months",
    challenge: [
      "The bank had historically relied on project managers and developers to perform business analysis activities. This resulted in inconsistent quality, repeated mistakes, and a growing disconnect between business needs and technical delivery.",
      "Leadership recognised the gap but had no internal expertise to define what a good BA function looked like or how to build one.",
    ],
    approach: [
      "We designed a comprehensive BA capability framework covering competencies, methodologies, tooling, and career paths. We then supported the recruitment of 15 analysts across three seniority levels.",
      "Over six months, we provided hands-on mentoring, established a community of practice, and created a library of templates and standards tailored to the bank's regulatory context.",
    ],
    results: [
      { value: "15", label: "BAs recruited and trained" },
      { value: "6", label: "Months to operational CoE" },
      { value: "30%", label: "Reduction in project rework" },
    ],
    qualitativeOutcome:
      "Two years on, the CoE has grown to 22 members and has been recognised internally as a model for capability building across the bank.",
    testimonial: {
      quote: "BA Pro didn't just build us a team. They built us a capability that keeps getting stronger on its own.",
      name: "Michael Torres",
      role: "CTO, UK Banking Division",
    },
    image: "/placeholder-case-study-5.jpg",
  },
  {
    slug: "logistics-process-automation",
    title: "Identifying \u00A31.2M in Process Automation Savings for a Logistics Firm",
    serviceTag: "Process Optimisation and Agent-Readiness",
    serviceSlug: "process-optimisation-agent-readiness",
    client: "A European Logistics Provider",
    industry: "Logistics",
    duration: "6 weeks",
    summary:
      "A logistics company suspected inefficiency but couldn't quantify it. We mapped 14 core processes, identified automation opportunities, and built a prioritised business case.",
    keyMetric: "\u00A31.2M in annual savings identified",
    challenge: [
      "The client operated 14 core business processes across three countries, with significant manual intervention at every stage. They knew there were inefficiencies but lacked the analytical capability to quantify them or prioritise improvements.",
    ],
    approach: [
      "We deployed a two-person team for six weeks, conducting process walkthroughs, time-motion analysis, and stakeholder interviews across all three geographies. Each process was mapped, measured, and assessed for automation potential using a proprietary scoring framework.",
    ],
    results: [
      { value: "1.2", label: "Million in savings identified" },
      { value: "14", label: "Processes mapped" },
      { value: "6", label: "Week engagement" },
    ],
    qualitativeOutcome:
      "The client used our analysis to secure board-level funding for a multi-year process automation programme. Three of the five quick-win automations were implemented within the first quarter.",
    image: "/placeholder-case-study-6.jpg",
  },
  {
    slug: "media-agent-economics-governance",
    title: "How a Broadcasting Group Built a Compute Governance Framework and Saved 35% on Agent Costs",
    serviceTag: "Agent Economics and Compute Governance",
    serviceSlug: "agent-economics-compute-governance",
    client: "Meridian Broadcasting Group",
    industry: "Media",
    duration: "5 weeks",
    summary:
      "A major UK broadcasting group had launched 14 agent initiatives across content operations, ad sales, and audience analytics -- with no centralised governance. Compute costs were scaling at 22% month-on-month with no clear ROI attribution. We built their agent economics framework and compute governance model.",
    keyMetric: "35% reduction in agent compute spend",
    challenge: [
      "Meridian had embraced AI agents enthusiastically, with individual departments commissioning agent projects independently. By the time the CFO requested a consolidated view, the organisation was running 14 active agent use cases across three model providers, with monthly compute costs approaching six figures and no structured way to evaluate which initiatives were delivering value.",
      "The CIO described it as 'the wild west of token spending' -- every team had budget authority to spin up agent workloads, but nobody owned the aggregate cost or could demonstrate return on investment at the portfolio level.",
    ],
    approach: [
      "We conducted a rapid five-week engagement starting with a full inventory of active agent use cases, their compute consumption patterns, and their claimed business outcomes. We then built a prioritisation framework scoring each use case on value delivered per unit of compute consumed.",
      "We designed a compute governance model including a quarterly review board, standardised business case templates for new agent initiatives, usage dashboards with alerting thresholds, and a vendor cost benchmarking analysis that identified immediate savings through model selection optimisation and prompt engineering improvements.",
    ],
    results: [
      { value: "35%", label: "Compute cost reduction" },
      { value: "14", label: "Agent use cases evaluated" },
      { value: "5", label: "Week engagement" },
    ],
    qualitativeOutcome:
      "The governance framework gave the CFO confidence to increase the overall agent investment by 40% the following quarter -- because for the first time, every pound of compute spend had a defensible business case behind it. Three low-value agent initiatives were retired, and the budget was redirected to high-impact use cases.",
    testimonial: {
      quote: "BA Pro gave us the shark tank for compute we desperately needed. We're spending more on agents now, not less -- but every penny is justified.",
      name: "Rachel Whitmore",
      role: "CFO, Meridian Broadcasting Group",
    },
    image: "/placeholder-case-study-7.jpg",
  },
  {
    slug: "logistics-agent-workflow-design",
    title: "Designing Human-Agent Workflows for a National Logistics Provider's Operations Centre",
    serviceTag: "Agent Workflow Design and Orchestration",
    serviceSlug: "agent-workflow-design-orchestration",
    client: "Hartwell Logistics",
    industry: "Logistics",
    duration: "6 weeks",
    summary:
      "A national logistics provider wanted to deploy agents into their operations centre to handle shipment exception management -- but their first prototype had a 40% error rate because nobody had designed the human-agent handoff points. We designed three production-ready agent workflows with proper guardrails.",
    keyMetric: "40% error rate reduced to 3% with designed workflows",
    challenge: [
      "Hartwell Logistics had built a prototype agent for shipment exception handling -- rerouting delayed packages, notifying customers, and adjusting delivery schedules. The prototype worked in demos but failed in production: it made incorrect rerouting decisions 40% of the time because the workflow lacked proper decision boundaries, escalation triggers, and human checkpoints.",
      "The operations director recognised that the technology was not the problem -- the agent was capable. The problem was that nobody had rigorously designed how the agent should interact with human dispatchers, what decisions it could make autonomously, and when it must escalate.",
    ],
    approach: [
      "We ran a six-week engagement designing three interconnected agent workflows: shipment exception triage, customer notification, and schedule replanning. For each workflow, we mapped the full decision logic, defined agent autonomy boundaries calibrated to financial risk thresholds, and specified human-in-the-loop checkpoints.",
      "We designed a multi-agent orchestration model where specialised agents handled each workflow stage, with a coordination layer managing handoffs. We also built the testing strategy including adversarial test scenarios that deliberately triggered edge cases the prototype had failed on.",
    ],
    results: [
      { value: "3%", label: "Error rate (from 40%)" },
      { value: "3", label: "Workflows designed" },
      { value: "68%", label: "Exceptions handled autonomously" },
    ],
    qualitativeOutcome:
      "Within four weeks of deploying the designed workflows, agent-handled exceptions had a lower error rate than the fully manual process. Dispatchers reported that the human-in-the-loop checkpoints were positioned at exactly the right decision points -- they reviewed high-risk decisions but were not overwhelmed with approvals for routine actions.",
    testimonial: {
      quote: "Our first attempt at agents was a disaster. BA Pro showed us that the missing piece was not better AI -- it was better workflow design.",
      name: "David Osei",
      role: "Operations Director, Hartwell Logistics",
    },
    image: "/placeholder-case-study-8.jpg",
  },
];

export const insightPosts: InsightPost[] = [
  {
    slug: "requirements-debt-hidden-cost",
    title: "Requirements Debt: The Hidden Cost That's Slowing Your Delivery",
    category: "Requirements",
    date: "2026-03-28",
    readTime: "6 min read",
    excerpt:
      "Technical debt gets all the attention, but requirements debt -- the accumulated cost of ambiguous, incomplete, or untested requirements -- is often the bigger problem. Here's how to identify and address it.",
    image: "/placeholder-insight-1.jpg",
  },
  {
    slug: "stakeholder-mapping-beyond-basics",
    title: "Stakeholder Mapping Beyond the Basics: A Practitioner's Guide",
    category: "Strategy",
    date: "2026-03-15",
    readTime: "8 min read",
    excerpt:
      "Most stakeholder maps are created once and forgotten. This guide shows you how to build a living stakeholder engagement strategy that evolves with your programme.",
    image: "/placeholder-insight-2.jpg",
  },
  {
    slug: "five-signs-ba-function-underperforming",
    title: "Five Signs Your BA Function Is Underperforming (And What to Do About It)",
    category: "Practice",
    date: "2026-03-01",
    readTime: "5 min read",
    excerpt:
      "A business analysis function should be a force multiplier. If yours feels like overhead, these five diagnostic questions will help you understand why -- and fix it.",
    image: "/placeholder-insight-3.jpg",
  },
  {
    slug: "process-optimisation-without-technology",
    title: "Process Optimisation Without Technology: Why the Best Improvements Are Free",
    category: "Process",
    date: "2026-02-18",
    readTime: "7 min read",
    excerpt:
      "Before you invest in automation, ask whether the process needs to exist at all. The most impactful optimisations often involve removing steps, not digitising them.",
    image: "/placeholder-insight-4.jpg",
  },
  {
    slug: "digital-transformation-honest-conversation",
    title: "The Honest Conversation Your Digital Transformation Programme Needs",
    category: "Strategy",
    date: "2026-02-05",
    readTime: "9 min read",
    excerpt:
      "Most transformation programmes fail because nobody is willing to say the uncomfortable things out loud. Here are the five conversations every programme sponsor should be having.",
    image: "/placeholder-insight-5.jpg",
  },
  {
    slug: "user-stories-done-right",
    title: "User Stories Done Right: Why 'As a User' Is Almost Always Wrong",
    category: "Requirements",
    date: "2026-01-20",
    readTime: "6 min read",
    excerpt:
      "The 'As a [user], I want [feature], so that [benefit]' format is everywhere -- and it's being used badly everywhere. Here's how to write user stories that actually improve delivery.",
    image: "/placeholder-insight-6.jpg",
  },
  {
    slug: "change-management-real-ai-challenge",
    title: "Why Change Management Is the Real AI Challenge",
    category: "AI & Agents",
    date: "2026-04-02",
    readTime: "8 min read",
    excerpt:
      "Enterprises keep treating AI adoption as a technology problem. It is not. The organisations failing at agent deployment are not failing because the models are wrong -- they are failing because nobody prepared the humans. Change management is the discipline that separates agent initiatives that deliver value from those that get quietly switched off.",
    image: "/placeholder-insight-7.jpg",
  },
  {
    slug: "token-economics-budget-conversation",
    title: "Token Economics: The Budget Conversation Nobody's Having",
    category: "AI & Agents",
    date: "2026-04-04",
    readTime: "7 min read",
    excerpt:
      "Every enterprise has an AI strategy. Almost none have an AI budget model that their CFO believes. Token costs, compute scaling, and model selection economics are the financial conversations that will determine which agent programmes survive past the pilot phase -- and most organisations are not having them.",
    image: "/placeholder-insight-8.jpg",
  },
];

export const teamMembers: TeamMember[] = [
  { name: "Alexandra Hartley", title: "Founder & Principal Consultant", image: "/placeholder-team-1.jpg", linkedin: "#" },
  { name: "James Okafor", title: "Senior Business Analyst", image: "/placeholder-team-2.jpg", linkedin: "#" },
  { name: "Priya Sharma", title: "Process Optimisation Lead", image: "/placeholder-team-3.jpg", linkedin: "#" },
  { name: "Marcus Chen", title: "Digital Transformation Advisor", image: "/placeholder-team-4.jpg", linkedin: "#" },
];

export const values = [
  {
    title: "Outcomes over methodology",
    description:
      "We use whatever approach works best for your situation. Agile, waterfall, hybrid -- the methodology is a means, not an end. We measure ourselves by what you deliver, not by which framework we follow.",
  },
  {
    title: "Understanding over documentation",
    description:
      "A shared understanding in the room is worth more than a perfect document nobody reads. We create just enough documentation to support delivery, not to justify our existence.",
  },
  {
    title: "Partnership over delivery",
    description:
      "We're not a body shop. We work alongside your teams, transfer knowledge at every opportunity, and design every engagement to leave you more capable than when we started.",
  },
  {
    title: "Clarity over completeness",
    description:
      "Perfect information is the enemy of progress. We help teams make good decisions with the information available, then iterate as understanding grows.",
  },
];

export const faqItems = [
  {
    question: "How long does a typical engagement last?",
    answer:
      "Most engagements run between 6 and 16 weeks, depending on scope and complexity. We always start with a discovery phase (typically 1-2 weeks) to understand your situation before committing to a timeline. Some clients retain us on an ongoing basis for continuous improvement work.",
  },
  {
    question: "What industries do you work with?",
    answer:
      "We work across financial services, healthcare, retail, logistics, and technology. Our business analysis methodologies are industry-agnostic, though we bring specific domain knowledge in regulated industries like banking and healthcare.",
  },
  {
    question: "Do you work with remote teams?",
    answer:
      "Absolutely. We've delivered successful engagements with fully remote, hybrid, and co-located teams across the UK and Europe. Our facilitation techniques are designed to work effectively in any setting, with specific adaptations for remote workshops.",
  },
  {
    question: "What's the difference between BA Pro and a staffing agency?",
    answer:
      "Staffing agencies provide people. We provide outcomes. Every engagement is structured around specific deliverables and measurable results, not time-and-materials billing. We bring a methodology, not just a resource.",
  },
  {
    question: "How do you price your services?",
    answer:
      "We offer both fixed-price project engagements and retained advisory arrangements. Pricing depends on scope, duration, and complexity. We always provide a detailed proposal after an initial discovery conversation -- no surprises.",
  },
  {
    question: "Can you work alongside our existing consultants or internal teams?",
    answer:
      "Yes, and we prefer it. Our best outcomes come from close collaboration with your internal teams. We're designed to complement, not replace. Knowledge transfer is built into every engagement.",
  },
];

export const clientLogos = [
  "TechCorp",
  "FinanceHub",
  "RetailGroup",
  "HealthNet",
  "LogiFlow",
  "DataSphere",
  "CloudPeak",
  "SecureBase",
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We listen before we advise. Through stakeholder interviews, process walkthroughs, and document analysis, we build a clear picture of where you are and where the friction lies.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We translate discovery findings into structured analysis: requirements, process maps, stakeholder strategies, or transformation roadmaps -- whatever your situation demands.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We work alongside your teams to implement recommendations, facilitate workshops, and ensure analysis translates into action. No shelf-ware.",
  },
  {
    number: "04",
    title: "Evolve",
    description:
      "We transfer knowledge, establish feedback loops, and ensure your team can sustain and build on the improvements independently.",
  },
];
