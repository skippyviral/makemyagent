import {
  Bot,
  Briefcase,
  Building2,
  Calculator,
  CalendarCheck,
  ChartNoAxesCombined,
  ClipboardCheck,
  Clock3,
  Database,
  Factory,
  FileSearch,
  FileText,
  Gauge,
  Handshake,
  HeartHandshake,
  LifeBuoy,
  LockKeyhole,
  MessagesSquare,
  Plug,
  RefreshCw,
  Rocket,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Target,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Home — live agent demo                                             */
/* ------------------------------------------------------------------ */

export interface DemoStep {
  label: string;
  result: string;
}

export interface DemoTab {
  id: string;
  label: string;
  icon: LucideIcon;
  channel: string;
  badge: string;
  title: string;
  message: string;
  steps: DemoStep[];
  result: string;
  timing: string;
  note: string;
}

export const demoTabs: DemoTab[] = [
  {
    id: 'lead',
    label: 'Lead Agent',
    icon: Zap,
    channel: 'WhatsApp · 09:42',
    badge: 'New enquiry',
    title: 'New enquiry from Shree Coatings',
    message:
      '“Hi, we need 40 units of industrial primer delivered to Vadodara by Friday. Can you share your best price?”',
    steps: [
      { label: 'Read the enquiry', result: '40 units · Vadodara · Friday' },
      {
        label: 'Qualify against your rules',
        result: 'Budget, timeline & authority confirmed',
      },
      { label: 'Check stock & price sheet', result: 'In stock · Standard pricing' },
      { label: 'Book the next step', result: 'Site visit · Thu, 11:00 AM' },
    ],
    result: 'Site visit booked',
    timing: '38 sec',
    note: 'No manual touch',
  },
  {
    id: 'quote',
    label: 'Quote Agent',
    icon: FileText,
    channel: 'Email · RFQ attached',
    badge: 'New RFQ',
    title: 'RFQ from Unity Interiors',
    message:
      '“Attached is our 12-line requirement list for a Pune project. Please send a quote with GST and delivery by Monday.”',
    steps: [
      { label: 'Read the PDF & line items', result: '12 items matched' },
      { label: 'Check inventory & price list', result: '10 in stock · 2 backordered' },
      { label: 'Apply dealer pricing & GST', result: '₹1,28,400 incl. GST' },
      { label: 'Draft quote for approval', result: 'QT-1042 ready to review' },
    ],
    result: 'Draft quote ready',
    timing: '52 sec',
    note: '1 approval needed',
  },
  {
    id: 'support',
    label: 'Support Agent',
    icon: LifeBuoy,
    channel: 'WhatsApp · 14:18',
    badge: 'Existing customer',
    title: 'Where is my order?',
    message:
      '“Hi, this is Meera from Nova Homes. When will our primer order dispatch? Also, please send the latest ledger copy.”',
    steps: [
      { label: 'Identify customer & order', result: 'Nova Homes · PO 2281' },
      { label: 'Check dispatch status', result: 'Dispatches tomorrow, 10:30 AM' },
      { label: 'Pull ledger & share PDF', result: 'Ledger sent · Balance ₹42,000' },
      { label: 'Offer human help if needed', result: 'No escalation needed' },
    ],
    result: 'Query resolved',
    timing: '21 sec',
    note: 'Full audit log',
  },
];

/* ------------------------------------------------------------------ */
/*  Home — problem section                                             */
/* ------------------------------------------------------------------ */

export const painPoints = [
  {
    tag: 'Slow first response',
    title: 'A lead comes in at 9:42 pm.',
    body: 'It gets a reply at 10:15 the next morning. By then, they have already spoken to someone else.',
    cost: 'Revenue quietly leaks to whoever answers first.',
  },
  {
    tag: 'Manual handoffs',
    title: 'A quote needs three systems.',
    body: 'Stock in one place. Pricing in another. Approval on WhatsApp. The customer waits two days.',
    cost: 'Your best people become human copy-paste machines.',
  },
  {
    tag: 'Busywork at scale',
    title: 'A customer asks for an update.',
    body: 'Someone stops what they are doing to check dispatch, pull a ledger, and send a screenshot.',
    cost: 'The same questions eat hours every single week.',
  },
];

export const marqueeItems = [
  'WhatsApp Business',
  'Email & calendars',
  'HubSpot',
  'Zoho',
  'Tally',
  'SAP',
  'Google Sheets',
  'Shopify',
  'Custom ERP',
  'REST APIs',
];

/* ------------------------------------------------------------------ */
/*  Agent Finder                                                       */
/* ------------------------------------------------------------------ */

export interface FinderOption {
  id: string;
  tab: string;
  pick: string;
  icon: LucideIcon;
  agentSlug: string;
  title: string;
  blurb: string;
  steps: string[];
  tools: string;
  timeline: string;
}

export const finderOptions: FinderOption[] = [
  {
    id: 'leads',
    tab: 'Respond to leads',
    pick: 'Leads wait hours for a reply',
    icon: Zap,
    agentSlug: 'lead-response',
    title: 'Lead Response Agent',
    blurb:
      'Replies in seconds, qualifies every enquiry against your rules, and books the next step—across WhatsApp, email, and your website.',
    steps: [
      'Enquiry arrives from any channel',
      'Agent answers and qualifies against your rules',
      'Books a meeting or routes a hot lead to your team',
      'Follows up until there is a clear yes or no',
    ],
    tools: 'WhatsApp · Email · CRM · Calendar',
    timeline: '2–3 weeks',
  },
  {
    id: 'quotes',
    tab: 'Send quotes faster',
    pick: 'Quotes take days, not minutes',
    icon: FileText,
    agentSlug: 'quote-proposal',
    title: 'Quote & Proposal Agent',
    blurb:
      'Reads RFQs in any format, checks stock and pricing, and prepares a branded quote for one-tap approval.',
    steps: [
      'RFQ arrives as text, PDF, email, or even a photo',
      'Agent extracts line items and matches your products',
      'Checks inventory, price rules, GST, and delivery terms',
      'Drafts the quote—you review and send with one tap',
    ],
    tools: 'Tally / ERP · Price sheets · Email · WhatsApp',
    timeline: '3–4 weeks',
  },
  {
    id: 'support',
    tab: 'Handle customer questions',
    pick: 'The same questions keep coming back',
    icon: MessagesSquare,
    agentSlug: 'customer-support',
    title: 'Customer Support Agent',
    blurb:
      'Answers order status, dispatch, policy, and documentation questions from your live systems—and escalates the tricky ones.',
    steps: [
      'Customer message arrives on WhatsApp or email',
      'Agent identifies the customer and the real intent',
      'Pulls live order, dispatch, or policy data to answer',
      'Hands off with full context when a human is needed',
    ],
    tools: 'WhatsApp · Email · ERP · Knowledge base',
    timeline: '2–3 weeks',
  },
  {
    id: 'finance',
    tab: 'Close the books faster',
    pick: 'Month-end is a manual marathon',
    icon: Calculator,
    agentSlug: 'finance-ops',
    title: 'Finance Ops Agent',
    blurb:
      'Matches invoices with POs and GRNs, flags mismatches before payment, and follows up on overdue invoices.',
    steps: [
      'Invoice arrives by email or from your accounting tool',
      'Agent runs a 3-way match against PO and GRN',
      'Mismatches and missing documents are flagged with sources',
      'Approvals are routed and payment follow-ups go out',
    ],
    tools: 'Tally / SAP · Bank statements · Email · Sheets',
    timeline: '3–4 weeks',
  },
  {
    id: 'ops',
    tab: 'Stop stockouts',
    pick: 'Stock surprises and vendor chasing',
    icon: RefreshCw,
    agentSlug: 'procurement',
    title: 'Procurement & Reorder Agent',
    blurb:
      'Watches stock and open orders, drafts purchase orders before a shortage hits, and chases vendors for confirmations.',
    steps: [
      'Stock drops below the threshold you set',
      'Agent checks open POs, lead times, and upcoming demand',
      'Drafts a reorder from your approved vendor list',
      'Routes it for approval, then follows up on delivery',
    ],
    tools: 'Inventory / ERP · Vendor master · Email · WhatsApp',
    timeline: '3–4 weeks',
  },
  {
    id: 'custom',
    tab: 'Something else',
    pick: 'A workflow that is unique to us',
    icon: Sparkles,
    agentSlug: 'custom',
    title: 'A custom agent, built around you',
    blurb:
      'If the work is repeatable and follows rules you can explain, it can probably be an agent. Tell us how it runs today.',
    steps: [
      'Tell us how the work happens today',
      'We map the steps, systems, and decisions together',
      'We build a working version around one workflow',
      'You test it on real cases before it goes live',
    ],
    tools: 'Your existing stack, connected through APIs',
    timeline: "Let's scope it",
  },
];

/* ------------------------------------------------------------------ */
/*  Process                                                            */
/* ------------------------------------------------------------------ */

export interface ProcessStep {
  n: string;
  title: string;
  time: string;
  text: string;
  output: string;
}

export const processSteps: ProcessStep[] = [
  {
    n: '01',
    title: 'Map',
    time: 'Week 1',
    text: 'A focused working session to choose the right first workflow, understand how it runs today, and define what success looks like.',
    output: 'Automation map + success metrics',
  },
  {
    n: '02',
    title: 'Build',
    time: 'Weeks 1–2',
    text: 'We connect your tools, encode your rules and guardrails, and build your agent in short review cycles—so you see progress early.',
    output: 'Working agent in staging',
  },
  {
    n: '03',
    title: 'Launch',
    time: 'Weeks 2–3',
    text: 'We run a controlled pilot on your live channels, train your team, and tighten anything that feels off before full rollout.',
    output: 'Agent live + team playbook',
  },
  {
    n: '04',
    title: 'Improve',
    time: 'Ongoing',
    text: 'We monitor performance, handle edge cases, and add new skills as your agent earns more responsibility.',
    output: 'Monthly report + roadmap',
  },
];

export interface Phase {
  n: string;
  title: string;
  timing: string;
  summary: string;
  doing: string[];
  output: string;
  outputDetail: string;
  icon: LucideIcon;
}

export const phases: Phase[] = [
  {
    n: '01',
    title: 'Discover & map',
    timing: 'Week 0–1',
    summary:
      'We start with the work, not the technology. In a focused working session we map how the chosen workflow runs today, where it leaks time, and what a great outcome looks like.',
    doing: [
      'Pick the first workflow with the clearest pain and payback',
      'Map every step, handoff, system, and decision',
      'Agree on success metrics and what the agent must never do',
      'Review your tools, data access, and approval rules',
    ],
    output: 'Agent brief & success scorecard',
    outputDetail: 'One page everyone signs off on before we build.',
    icon: FileSearch,
  },
  {
    n: '02',
    title: 'Design & build',
    timing: 'Week 1–3',
    summary:
      'We build your agent around your rules and your stack. You see it working in short demos, not a big reveal at the end.',
    doing: [
      'Connect the systems your workflow needs',
      'Encode your pricing, escalation, and approval rules',
      'Test normal cases, edge cases, and failure paths',
      'Tune tone, templates, and handoff messages with your team',
    ],
    output: 'Working agent in staging',
    outputDetail: 'Tested on real examples with a full audit log.',
    icon: Workflow,
  },
  {
    n: '03',
    title: 'Pilot & launch',
    timing: 'Week 3–4',
    summary:
      'We launch carefully. Your agent starts on live channels with clear guardrails, and your team knows exactly when and how to step in.',
    doing: [
      'Run a controlled pilot on agreed channels',
      'Train your team on approvals, overrides, and escalations',
      'Watch real conversations and fix issues quickly',
      'Switch on the full workflow once everyone is confident',
    ],
    output: 'Live agent + team playbook',
    outputDetail: 'Clear ownership, escalation paths, and a short how-to.',
    icon: Rocket,
  },
  {
    n: '04',
    title: 'Run & improve',
    timing: 'Ongoing',
    summary:
      'An agent gets better with feedback. We keep an eye on quality, tune the rough edges, and help you decide what to automate next.',
    doing: [
      'Monitor conversations, accuracy, and response times',
      'Tune prompts, rules, and templates as reality changes',
      'Share a simple monthly performance summary',
      'Plan the next agent or workflow when it makes sense',
    ],
    output: 'Performance report + improvement backlog',
    outputDetail: 'Proof of what is working, and a clear next step.',
    icon: ChartNoAxesCombined,
  },
];

export const deliverables = [
  {
    icon: FileSearch,
    title: 'Workflow map',
    text: 'A clear picture of how the work runs today, where it breaks, and what the agent will own.',
  },
  {
    icon: Bot,
    title: 'Production-grade agent',
    text: 'Built for real conversations and messy inputs—not a fragile demo that only works in a sandbox.',
  },
  {
    icon: ShieldCheck,
    title: 'Guardrails & approvals',
    text: 'Clear limits on what the agent can do alone and when it must ask a human.',
  },
  {
    icon: Plug,
    title: 'Integration layer',
    text: 'Connections to the tools you already use, with error handling and retries built in.',
  },
  {
    icon: Users,
    title: 'Team enablement',
    text: 'A short playbook and walkthrough so your team knows how to work with their new agent.',
  },
  {
    icon: Gauge,
    title: 'Performance reporting',
    text: 'A simple view of response times, volumes, outcomes, and where a human stepped in.',
  },
];

export const pillars = [
  {
    icon: LockKeyhole,
    title: 'Security by default',
    text: 'Scoped access, role-based permissions, and audit logs. Your data is never used to train public models, and private deployment is available where required.',
  },
  {
    icon: Handshake,
    title: 'Humans in the loop',
    text: 'Your agent knows what it can do alone—and exactly when to ask a person. Approval gates and escalation rules are designed with you, not bolted on later.',
  },
  {
    icon: Plug,
    title: 'No rip-and-replace',
    text: 'We connect to the systems you already run on—WhatsApp, email, CRM, ERP, Tally, spreadsheets, and custom tools with APIs. No painful migration.',
  },
];

export const industries = [
  {
    icon: Factory,
    title: 'Manufacturing & distribution',
    text: 'Faster RFQs, stock-aware quoting, dispatch updates, and vendor follow-ups.',
  },
  {
    icon: Building2,
    title: 'Real estate & infrastructure',
    text: 'Instant lead response, site-visit booking, and persistent follow-ups.',
  },
  {
    icon: Briefcase,
    title: 'Professional services',
    text: 'Proposal drafts, client onboarding, document collection, and status updates.',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare & diagnostics',
    text: 'Appointment coordination, report sharing, and routine patient queries.',
  },
  {
    icon: Scale,
    title: 'Financial services',
    text: 'Document-heavy workflows, compliance checks, and client communication.',
  },
  {
    icon: ShoppingBag,
    title: 'D2C & retail',
    text: 'Order tracking, returns, product questions, and post-purchase follow-ups.',
  },
];

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */

export const pricingIncludes = [
  'One clearly defined agent and workflow',
  'Workflow mapping and success criteria',
  'Built around your existing tools',
  'Human approvals and guardrails',
  'Testing, controlled pilot, and team handover',
];

export const oneAgentMeans = [
  {
    icon: Target,
    title: 'One job, done end-to-end',
    text: 'For example: every inbound lead is answered, qualified, and booked—or routed to the right person. Not five unrelated tasks.',
  },
  {
    icon: Database,
    title: 'One core set of tools',
    text: 'Connections to the systems that workflow needs—like WhatsApp, your CRM, and your calendar—confirmed during scoping.',
  },
  {
    icon: ShieldCheck,
    title: 'One approval flow',
    text: 'Clear rules for what your agent handles alone, what needs a one-tap approval, and when a person takes over.',
  },
];

export const pricingReasons = [
  {
    n: '01',
    title: 'Low-risk first step',
    text: 'You try a real agent on a real workflow without committing to a large transformation programme.',
  },
  {
    n: '02',
    title: 'Proof before scale',
    text: 'See the quality, speed, and accuracy for yourself. Then decide whether to add another agent.',
  },
  {
    n: '03',
    title: 'Built to grow with you',
    text: 'Every agent is designed to fit into a bigger operating system—so your first one is never throwaway work.',
  },
];

export const pricingPrinciples = [
  'You approve the scope before we build.',
  'Every additional agent is the same flat ₹15,000.',
  'No lock-in and no surprise invoices.',
  'If a smaller scope is the right first step, we will tell you.',
];

export const extraScopeExamples = [
  'A system we have not connected before, or one with no clean API',
  'Complex pricing logic, multi-level approvals, or high-volume infrastructure',
  'Multiple workflows or channels bundled into one agent',
  'Ongoing managed operations after launch, if you want us to run it for you',
];

/* ------------------------------------------------------------------ */
/*  FAQs                                                               */
/* ------------------------------------------------------------------ */

export interface FaqItem {
  q: string;
  a: string;
}

export const generalFaqs: FaqItem[] = [
  {
    q: 'What exactly is an AI agent?',
    a: 'More than a chatbot. An agent can read a request, make decisions against your rules, use your business systems, take action, and know when to involve a person. It owns a job—not just a conversation.',
  },
  {
    q: 'Will it replace my team?',
    a: 'No. It takes over the repetitive, always-on work that slows your team down. Your people stay in control of judgement calls, relationships, and exceptions.',
  },
  {
    q: 'How long until it is live?',
    a: 'Most first agents go live in 2–4 weeks. Simpler workflows can move faster; complex integrations take longer. We agree on a timeline and scope before we start.',
  },
  {
    q: 'Do I need to change my software?',
    a: 'No. We build around the tools you already use—WhatsApp, email, CRM, ERP, Tally, spreadsheets, and custom systems with APIs. No rip-and-replace.',
  },
  {
    q: 'Is my data safe?',
    a: 'Your agents run with scoped access, audit logs, and human approvals where needed. Data handling and deployment are agreed upfront—including private or on-premises options where required. Your data is never used to train public models.',
  },
  {
    q: 'What does it cost?',
    a: 'A flat ₹15,000 per agent. That includes building and launching one agent for a clearly defined workflow, with the scope agreed in writing before we start. Need more than one agent? Each additional agent is also ₹15,000.',
  },
];

export const pricingFaqs: FaqItem[] = [
  {
    q: 'What does the ₹15,000 cover?',
    a: 'One MakeMyAgent built for one clearly defined workflow: workflow mapping, configuration, standard integrations for that workflow, testing, a controlled pilot, and handover. We confirm exactly what is included in writing before any work begins.',
  },
  {
    q: 'Are there any hidden charges?',
    a: 'No. Once the scope is agreed, the fee for that agent is a flat ₹15,000. If your workflow needs something outside the standard scope, we will tell you upfront—before starting—so there are no surprises later.',
  },
  {
    q: 'What counts as one agent?',
    a: 'One agent owns one job end-to-end—for example, answering and qualifying every inbound lead, or drafting every quote from an RFQ. It usually connects to one core set of tools and follows one approval flow. If you need a second job done, that is a second agent.',
  },
  {
    q: 'Can I add more agents later?',
    a: 'Yes. Start with the workflow that hurts most, see how it performs, and add more when you are ready. Each additional agent is the same flat ₹15,000, scoped separately.',
  },
  {
    q: 'What if my workflow is more complex?',
    a: 'Tell us how it works today. If it can be delivered as a single well-defined agent, it stays at ₹15,000. If it needs a larger build, we will explain why and give you a clear, separate scope before you commit to anything.',
  },
  {
    q: 'Do you charge per user?',
    a: 'No. The price is per agent, not per seat. Your team can use the output of the agent without adding licence costs.',
  },
  {
    q: 'How do we get started?',
    a: 'Send us a short brief or message us on WhatsApp. We will set up a 30-minute working session, understand the workflow, and confirm the scope and timeline before any work starts.',
  },
];

/* ------------------------------------------------------------------ */
/*  About — values                                                     */
/* ------------------------------------------------------------------ */

export const values = [
  {
    n: '01',
    icon: Target,
    title: 'Outcomes over demos',
    text: 'An agent is only good if it moves a number that matters: faster replies, quicker quotes, fewer hours lost. We start there.',
  },
  {
    n: '02',
    icon: HeartHandshake,
    title: 'Human-guided by design',
    text: 'Autonomy is earned, not assumed. Your team decides where the agent can act alone and where a person approves.',
  },
  {
    n: '03',
    icon: LockKeyhole,
    title: 'Your data stays yours',
    text: 'Scoped access, private options, and no training on your data. Trust is the product—the agent is how we deliver it.',
  },
  {
    n: '04',
    icon: Clock3,
    title: 'Speed with substance',
    text: 'We move in weeks, not quarters. But we would rather ship something reliable than something flashy that falls over on day two.',
  },
];

export const parentCapabilities = [
  'Autonomous agents',
  'Enterprise RAG & search',
  'Chatbots & voice AI',
  'Workflow integrations',
];

// A few icons used only as visual anchors in copy blocks.
export const aboutIcons = {
  calendar: CalendarCheck,
  clipboard: ClipboardCheck,
  factory: Factory,
  users: Users,
};
