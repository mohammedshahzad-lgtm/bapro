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
  {
    slug: "requirements-engineering",
    title: "Requirements Engineering",
    shortDescription:
      "Get the requirements right the first time. We turn ambiguous wish-lists into precise, testable, buildable specifications.",
    longDescription:
      "We help organisations move from vague ideas and conflicting priorities to clear, testable requirements that development teams can actually build from. Our structured approach reduces rework, eliminates scope creep, and ensures every feature delivers real business value.",
    icon: "clipboard-check",
    subCapabilities: [
      { title: "User Story Workshops", description: "Collaborative sessions that extract real needs from stakeholders and translate them into actionable user stories with clear acceptance criteria." },
      { title: "Acceptance Criteria Definition", description: "Precise, testable criteria that remove ambiguity and give development teams confidence in what 'done' actually means." },
      { title: "Requirements Traceability Matrices", description: "End-to-end traceability from business objectives to technical requirements, ensuring nothing falls through the cracks." },
      { title: "Business Rules Documentation", description: "Comprehensive documentation of the rules that govern your domain, making complex logic explicit and testable." },
      { title: "Non-Functional Requirements", description: "Performance, security, scalability, and usability requirements defined upfront, not discovered in production." },
      { title: "Requirements Prioritisation", description: "MoSCoW, Kano, and value-vs-effort frameworks to ensure your team builds the most impactful features first." },
      { title: "Gap Analysis", description: "Systematic identification of what your current state is missing versus where you need to be." },
      { title: "Stakeholder Requirements Workshops", description: "Facilitated sessions that bring clarity to conflicting viewpoints and surface hidden assumptions." },
    ],
    whyContent: [
      "Most requirements failures aren't about writing better documents. They're about asking better questions, involving the right people, and creating shared understanding across teams that rarely speak the same language.",
      "At BA Pro, we don't just document what stakeholders say they want. We dig deeper to understand why they want it, what problem they're actually solving, and whether the proposed solution is the best path forward.",
      "Our requirements engineering practice is built on a simple principle: the cost of fixing a requirements defect increases exponentially the later it's discovered. A misunderstood requirement caught in a workshop costs minutes. The same misunderstanding caught in UAT costs weeks. In production? Months.",
    ],
    pullQuote: "The most expensive software is the kind nobody asked for.",
  },
  {
    slug: "process-optimisation",
    title: "Process Optimisation",
    shortDescription:
      "Eliminate waste and friction from your business processes. We map, measure, and redesign workflows for maximum efficiency.",
    longDescription:
      "We analyse your existing processes, identify bottlenecks, redundancies, and friction points, then redesign workflows that are faster, cheaper, and more reliable. Our approach is pragmatic: we optimise what exists before recommending wholesale change.",
    icon: "arrows-spin",
    subCapabilities: [
      { title: "Process Mapping & Modelling", description: "Visual documentation of current-state and future-state processes using BPMN 2.0 and value stream mapping." },
      { title: "Waste Identification", description: "Systematic analysis using lean principles to identify and eliminate non-value-adding activities." },
      { title: "Automation Opportunity Assessment", description: "Identifying which manual processes are candidates for automation and estimating the ROI." },
      { title: "KPI Framework Design", description: "Defining the metrics that matter and building dashboards to track process performance." },
      { title: "Change Impact Assessment", description: "Understanding who and what is affected by process changes before implementation begins." },
      { title: "Standard Operating Procedures", description: "Clear, maintainable documentation that ensures consistency and enables continuous improvement." },
    ],
    whyContent: [
      "Process optimisation isn't about drawing pretty diagrams. It's about understanding how work actually flows through your organisation -- and where it gets stuck.",
      "We combine lean thinking with modern business analysis techniques to deliver measurable improvements. Our clients typically see 20-40% reduction in process cycle times within the first quarter.",
      "We work alongside your teams, not in isolation. Every recommendation is grounded in reality, tested with the people who actually do the work, and designed to be sustainable long after we leave.",
    ],
    pullQuote: "You can't optimise what you can't see. And most organisations can't see their own processes clearly.",
  },
  {
    slug: "stakeholder-alignment",
    title: "Stakeholder Alignment",
    shortDescription:
      "Get everyone pulling in the same direction. We facilitate consensus and create shared understanding across teams and leaders.",
    longDescription:
      "Misalignment between stakeholders is the hidden tax on every project. We facilitate structured conversations, resolve conflicting priorities, and create the shared understanding that makes delivery possible. Our facilitation approach turns adversarial stakeholder dynamics into collaborative partnerships.",
    icon: "users",
    subCapabilities: [
      { title: "Stakeholder Analysis & Mapping", description: "Identifying who matters, what they care about, and how to engage them effectively throughout the project." },
      { title: "Facilitated Workshops", description: "Structured sessions designed to surface disagreements early, build consensus, and create actionable decisions." },
      { title: "Communication Strategy Design", description: "Tailored communication plans that keep the right people informed at the right time in the right way." },
      { title: "Conflict Resolution", description: "Structured approaches to resolving competing priorities and turning political dynamics into productive collaboration." },
      { title: "Executive Reporting Frameworks", description: "Clear, concise reporting structures that give leadership the information they need without the noise." },
      { title: "RACI & Governance Design", description: "Clear role definitions and decision-making frameworks that eliminate confusion about who owns what." },
    ],
    whyContent: [
      "Every project we've seen fail had one thing in common: stakeholders who thought they agreed but didn't. Alignment isn't about getting everyone in a room. It's about ensuring everyone leaves with the same understanding.",
      "Our facilitation techniques are designed to surface the disagreements that would otherwise emerge three months into delivery -- when they're expensive and demoralising to fix.",
      "We don't just facilitate meetings. We design engagement strategies that build genuine buy-in, create accountability, and ensure decisions stick.",
    ],
    pullQuote: "The biggest risk to any project isn't technical. It's the stakeholder conversation that never happened.",
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation Advisory",
    shortDescription:
      "Navigate digital change with clarity. We help you define what transformation actually means for your organisation.",
    longDescription:
      "Digital transformation fails when it starts with technology and forgets about people and processes. We help organisations define a clear transformation vision, assess readiness, and create pragmatic roadmaps that deliver value incrementally rather than promising revolution.",
    icon: "rocket",
    subCapabilities: [
      { title: "Transformation Readiness Assessment", description: "Honest evaluation of your organisation's capacity for change, identifying enablers and blockers." },
      { title: "Vision & Strategy Workshops", description: "Collaborative definition of what digital transformation means for your specific context and goals." },
      { title: "Technology Landscape Analysis", description: "Assessment of your current technology estate and identification of gaps, overlaps, and opportunities." },
      { title: "Roadmap Development", description: "Phased, achievable transformation plans that deliver value incrementally rather than betting everything on a big bang." },
      { title: "Business Case Development", description: "Evidence-based investment cases that quantify the value of transformation initiatives." },
      { title: "Vendor Assessment & Selection", description: "Structured evaluation of technology vendors and solutions against your actual requirements, not their marketing materials." },
      { title: "Operating Model Design", description: "Designing the organisational structures and ways of working that sustain transformation beyond the initial programme." },
    ],
    whyContent: [
      "Most digital transformation programmes fail not because of technology, but because of unclear objectives, poor stakeholder alignment, and unrealistic expectations. We fix the fundamentals before touching the technology.",
      "Our advisory approach starts with understanding where you are, where you need to be, and what's actually preventing you from getting there. Sometimes the answer is technology. Often it isn't.",
      "We believe in incremental transformation -- delivering value in weeks, not years. Every recommendation we make is designed to show measurable progress within 90 days.",
    ],
    pullQuote: "Transformation isn't a technology project. It's a clarity project.",
  },
  {
    slug: "ba-practice-building",
    title: "BA Practice Building",
    shortDescription:
      "Build internal BA capability that lasts. We help you hire, train, and structure a high-performing business analysis function.",
    longDescription:
      "Whether you're building a BA function from scratch or elevating an existing team, we provide the frameworks, training, and mentoring to create a self-sustaining centre of excellence. Our goal is to make ourselves unnecessary.",
    icon: "building",
    subCapabilities: [
      { title: "Competency Framework Development", description: "Defining the skills, behaviours, and career paths that attract and retain top BA talent." },
      { title: "BA Methodology & Templates", description: "Practical, adaptable methodologies and templates tailored to your organisation's context and maturity." },
      { title: "Recruitment Support", description: "Help defining roles, writing job descriptions, and assessing candidates who can actually do the work." },
      { title: "Training Programme Design", description: "Structured learning paths that build skills progressively, from junior analysts to senior practitioners." },
      { title: "Mentoring & Coaching", description: "Hands-on guidance for individual BAs and BA leaders to accelerate their development and impact." },
      { title: "Community of Practice Setup", description: "Establishing peer learning networks that keep your BA practice growing long after external support ends." },
    ],
    whyContent: [
      "A great BA practice isn't built by hiring a few senior analysts and hoping for the best. It requires intentional design: the right structure, the right skills, the right tools, and a culture that values analysis.",
      "We've helped organisations at every stage -- from startups hiring their first BA to enterprises restructuring teams of fifty. The common thread is that sustainable capability requires more than just people. It requires a system.",
      "Our engagement model is designed around knowledge transfer. Every framework we build, every workshop we run, every process we design is intended to be owned and evolved by your team after we leave.",
    ],
    pullQuote: "The best consulting engagement is the one that makes the consultant unnecessary.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "fintech-requirements-churn",
    title: "How a Fintech Startup Reduced Requirements Churn by 40% in 8 Weeks",
    serviceTag: "Requirements Engineering",
    serviceSlug: "requirements-engineering",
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
    serviceTag: "Process Optimisation",
    serviceSlug: "process-optimisation",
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
    serviceTag: "Stakeholder Alignment",
    serviceSlug: "stakeholder-alignment",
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
    serviceTag: "Digital Transformation Advisory",
    serviceSlug: "digital-transformation",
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
    serviceTag: "BA Practice Building",
    serviceSlug: "ba-practice-building",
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
    serviceTag: "Process Optimisation",
    serviceSlug: "process-optimisation",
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
