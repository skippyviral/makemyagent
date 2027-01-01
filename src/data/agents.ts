import {
  BarChart3,
  Calculator,
  FileText,
  MessagesSquare,
  PackageSearch,
  RefreshCw,
  Truck,
  UserPlus,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type AgentTint = 'blue' | 'lime' | 'orange' | 'sky' | 'paper';

export interface BlueprintStep {
  title: string;
  detail: string;
}

export interface Agent {
  slug: string;
  name: string;
  category: AgentCategory;
  icon: LucideIcon;
  tint: AgentTint;
  short: string;
  description: string;
  handles: string[];
  steps: BlueprintStep[];
  guardrails: string[];
  connects: string[];
  timeline: string;
  outcome: string;
}

export type AgentCategory =
  | 'Sales'
  | 'Customer experience'
  | 'Finance & operations'
  | 'People';

export const agentCategories: Array<'All' | AgentCategory> = [
  'All',
  'Sales',
  'Customer experience',
  'Finance & operations',
  'People',
];

export const agents: Agent[] = [
  {
    slug: 'lead-response',
    name: 'Lead Response Agent',
    category: 'Sales',
    icon: Zap,
    tint: 'blue',
    short: 'Replies to every enquiry in seconds, qualifies it, and books the next step.',
    description:
      'Your always-on first responder. It picks up enquiries from WhatsApp, email, web forms and lead marketplaces, answers common questions, qualifies against your rules, and books meetings or routes hot leads to your team.',
    handles: [
      'Instant replies to new enquiries, 24/7',
      'Qualification on budget, timeline, requirement and location',
      'Meeting booking, reminders and polite follow-ups',
    ],
    steps: [
      {
        title: 'Read the enquiry',
        detail: 'Identifies the channel, contact and intent in seconds.',
      },
      {
        title: 'Qualify against your rules',
        detail: 'Asks only the questions your team would ask, then scores the lead.',
      },
      {
        title: 'Answer and schedule',
        detail: 'Shares approved pricing guidance or books a slot on the right calendar.',
      },
      {
        title: 'Route or follow up',
        detail: 'Hands hot leads to a person and nudges quiet ones automatically.',
      },
    ],
    guardrails: [
      'Escalates pricing exceptions and unhappy leads to a person',
      'Checks your live calendar instead of guessing availability',
      'Logs every action with a clear audit trail',
    ],
    connects: ['WhatsApp Business', 'Email', 'Web forms', 'CRM', 'Calendar'],
    timeline: '2–3 weeks',
    outcome:
      'Every enquiry gets a fast, on-brand first response—even at 9 pm on a Sunday.',
  },
  {
    slug: 'quote-proposal',
    name: 'Quote & Proposal Agent',
    category: 'Sales',
    icon: FileText,
    tint: 'lime',
    short: 'Turns RFQs and requirement lists into accurate, ready-to-send quotes.',
    description:
      'Reads enquiries in whatever form they arrive—text, PDF, email, even a photo of a handwritten list—checks your price lists and stock, and drafts a branded quote for one-tap approval.',
    handles: [
      'Reads RFQs from PDFs, emails, WhatsApp and images',
      'Checks inventory, price rules, taxes and delivery terms',
      'Drafts a branded quote or proposal for approval',
    ],
    steps: [
      {
        title: 'Capture the requirement',
        detail: 'Extracts line items, quantities, delivery location and timeline.',
      },
      {
        title: 'Match products and prices',
        detail: 'Finds the right SKUs and applies your current pricing rules.',
      },
      {
        title: 'Check stock and terms',
        detail: 'Verifies availability and factors in GST, freight and lead time.',
      },
      {
        title: 'Draft for approval',
        detail: 'Sends a clean quote to your team for a one-tap OK.',
      },
    ],
    guardrails: [
      'No price goes out without the approval you choose',
      'Flags unusual discounts or out-of-stock items',
      'Keeps a version of every quote and its assumptions',
    ],
    connects: ['Tally / ERP', 'Price sheets', 'Email', 'WhatsApp', 'Google Sheets'],
    timeline: '3–4 weeks',
    outcome:
      'Quotes go out in minutes, not days—without giving up control on pricing.',
  },
  {
    slug: 'follow-up',
    name: 'Follow-up Agent',
    category: 'Sales',
    icon: RefreshCw,
    tint: 'orange',
    short: 'Chases every open quote and quiet lead with timely, personal nudges.',
    description:
      'Most deals are lost to silence, not price. This agent remembers every open conversation, follows up at the right moment, handles common objections, and tells your team when someone is ready to buy.',
    handles: [
      'Personalised follow-ups on WhatsApp and email',
      'Timely reminders for open quotes and pending decisions',
      'Sentiment and intent flags when a reply needs a human',
    ],
    steps: [
      {
        title: 'Watch open conversations',
        detail: 'Tracks quotes, leads and promised next steps in one place.',
      },
      {
        title: 'Choose the next nudge',
        detail: 'Personalises the message, channel and timing.',
      },
      {
        title: 'Handle common replies',
        detail: 'Answers FAQs and books a call when interest is clear.',
      },
      {
        title: 'Alert your team',
        detail: 'Flags hot replies, objections and dead ends.',
      },
    ],
    guardrails: [
      'Respects opt-outs and quiet hours',
      'Caps follow-ups so nobody feels chased',
      'Hands negotiations and complaints to a person',
    ],
    connects: ['CRM', 'WhatsApp', 'Email', 'Calendar'],
    timeline: '2–3 weeks',
    outcome:
      'Fewer deals slip through the cracks—without your team chasing reminders.',
  },
  {
    slug: 'customer-support',
    name: 'Customer Support Agent',
    category: 'Customer experience',
    icon: MessagesSquare,
    tint: 'sky',
    short: 'Answers common questions from your live data, around the clock.',
    description:
      'Gives customers real answers—not a maze of FAQs. It reads from your knowledge base and live systems to handle order status, dispatch, policies and documentation, then escalates anything tricky to your team.',
    handles: [
      'Order status, dispatch and delivery updates',
      'Policy, warranty, product and documentation questions',
      'Smart escalation with full context for edge cases',
    ],
    steps: [
      {
        title: 'Understand the ask',
        detail: 'Identifies the customer, intent and urgency.',
      },
      {
        title: 'Pull the answer',
        detail: 'Reads approved documents and live order or dispatch data.',
      },
      {
        title: 'Respond clearly',
        detail: 'Replies in your tone with the next step or document attached.',
      },
      {
        title: 'Escalate with context',
        detail: 'Hands off to a person when unsure or when asked.',
      },
    ],
    guardrails: [
      'Answers only from approved sources',
      'Escalates refunds, complaints and exceptions',
      'Keeps an audit log of every response',
    ],
    connects: ['WhatsApp Business', 'Email', 'ERP / order data', 'Knowledge base', 'Helpdesk'],
    timeline: '2–3 weeks',
    outcome:
      'Routine questions get resolved in seconds, so your team can handle the ones that need a human.',
  },
  {
    slug: 'order-dispatch',
    name: 'Order & Dispatch Agent',
    category: 'Customer experience',
    icon: Truck,
    tint: 'blue',
    short: 'Keeps customers and dealers updated from order to gate pass.',
    description:
      "No more 'let me check with the warehouse.' This agent follows each order through your systems, answers status queries, shares dispatch documents and flags delays before anyone has to ask.",
    handles: [
      'Proactive dispatch and delay updates',
      'Copies of invoices, e-way bills and test certificates',
      'Dealer and customer self-service on WhatsApp',
    ],
    steps: [
      {
        title: 'Track every order',
        detail: 'Monitors order, dispatch and gate-pass status.',
      },
      {
        title: 'Spot exceptions',
        detail: 'Flags delays, missing documents or stock holds.',
      },
      {
        title: 'Update the customer',
        detail: 'Sends clear status updates on the preferred channel.',
      },
      {
        title: 'Share documents',
        detail: 'Delivers invoices, e-way bills and certificates on request.',
      },
    ],
    guardrails: [
      'Only shares documents the customer is allowed to see',
      'Flags delays to your team before promising a date',
      'Keeps an auditable trail of every update',
    ],
    connects: ['ERP / Tally', 'Logistics updates', 'WhatsApp', 'Email'],
    timeline: '2–4 weeks',
    outcome:
      "Fewer 'where is my order?' calls and happier dealers—without adding a coordination desk.",
  },
  {
    slug: 'finance-ops',
    name: 'Finance Ops Agent',
    category: 'Finance & operations',
    icon: Calculator,
    tint: 'lime',
    short: 'Matches invoices, purchase orders and GRNs before payments go out.',
    description:
      'Takes the grind out of month-end. It compares invoices with purchase orders and goods receipts, flags mismatches and missing documents, and follows up on overdue payments with a clear record of every step.',
    handles: [
      '3-way matching across invoices, POs and GRNs',
      'Exception flags for rate, tax and quantity mismatches',
      'Polite, persistent payment follow-ups',
    ],
    steps: [
      {
        title: 'Collect the documents',
        detail: 'Pulls invoices, POs and GRNs from your systems and inbox.',
      },
      {
        title: 'Match line by line',
        detail: 'Compares rates, quantities, taxes and payment terms.',
      },
      {
        title: 'Flag exceptions',
        detail: 'Routes mismatches and missing documents to the right person.',
      },
      {
        title: 'Follow up',
        detail: 'Sends reminders and records every response.',
      },
    ],
    guardrails: [
      'Never releases a payment on its own',
      'Shows the exact mismatch with source references',
      'Keeps approvals and conversations in the audit trail',
    ],
    connects: ['Tally / SAP', 'Bank statements', 'Email', 'Google Sheets'],
    timeline: '3–4 weeks',
    outcome:
      'Books close faster and leaky invoices get caught before they are paid.',
  },
  {
    slug: 'procurement',
    name: 'Procurement & Reorder Agent',
    category: 'Finance & operations',
    icon: PackageSearch,
    tint: 'orange',
    short: 'Spots stock gaps early, drafts reorders, and nudges vendors.',
    description:
      'Watches stock levels and open orders, checks lead times, and prepares purchase orders before a shortage hits the floor. It can also chase vendors for confirmations and updated delivery dates.',
    handles: [
      'Stock threshold and consumption monitoring',
      'Draft purchase orders with your approved vendors',
      'Vendor confirmations and delivery follow-ups',
    ],
    steps: [
      {
        title: 'Monitor stock and demand',
        detail: 'Watches thresholds, open POs and upcoming demand.',
      },
      {
        title: 'Recommend a reorder',
        detail: 'Calculates what to buy, how much and from whom.',
      },
      {
        title: 'Draft the PO',
        detail: 'Creates the purchase order for your approval.',
      },
      {
        title: 'Chase confirmation',
        detail: 'Follows up with vendors and updates the delivery date.',
      },
    ],
    guardrails: [
      'No PO is sent without your approval',
      'Respects vendor limits and approved price lists',
      'Escalates unusual price jumps or delays',
    ],
    connects: ['Inventory / ERP', 'Vendor master', 'Email', 'WhatsApp'],
    timeline: '3–4 weeks',
    outcome:
      'Fewer stockouts and emergency buys—with purchasing still firmly in your control.',
  },
  {
    slug: 'reporting',
    name: 'Reporting Agent',
    category: 'Finance & operations',
    icon: BarChart3,
    tint: 'sky',
    short: 'Turns numbers from across your tools into a plain-English daily brief.',
    description:
      'Stop chasing updates before every review. This agent pulls the numbers that matter from your sales, finance and operations tools, spots what changed, and sends a short morning brief to the people who need it.',
    handles: [
      'Daily or weekly operating summaries',
      'Variance alerts on sales, collections and stock',
      'Ask-a-question access to business numbers',
    ],
    steps: [
      {
        title: 'Connect the sources',
        detail: 'Pulls data from your CRM, accounts, sheets and ERP.',
      },
      {
        title: 'Clean and compare',
        detail: 'Reconciles numbers and spots meaningful changes.',
      },
      {
        title: 'Write the brief',
        detail: 'Summarises what happened, why it matters and what to check.',
      },
      {
        title: 'Deliver and answer',
        detail: 'Sends it on WhatsApp or email and answers follow-up questions.',
      },
    ],
    guardrails: [
      'Every number links back to its source',
      'Role-based access to sensitive figures',
      'Flags data gaps instead of guessing',
    ],
    connects: ['Tally / ERP', 'CRM', 'Google Sheets', 'Email', 'WhatsApp'],
    timeline: '2–3 weeks',
    outcome:
      'Your team starts the day aligned—without anyone spending hours compiling spreadsheets.',
  },
  {
    slug: 'onboarding-hr',
    name: 'Onboarding & HR Agent',
    category: 'People',
    icon: UserPlus,
    tint: 'blue',
    short: "Answers policy questions and runs onboarding so managers don't have to.",
    description:
      'A helpful first stop for your team. It answers leave, policy and benefits questions from your handbook, guides new joiners through documents and tools, and keeps managers updated on every onboarding step.',
    handles: [
      'Policy, leave and benefits Q&A from your handbook',
      'New-joiner document collection and reminders',
      'Onboarding checklists across tools and teams',
    ],
    steps: [
      {
        title: 'Answer policy questions',
        detail: 'Reads from your approved handbook and letters.',
      },
      {
        title: 'Guide new joiners',
        detail: 'Shares documents, deadlines and first-week plans.',
      },
      {
        title: 'Coordinate access',
        detail: 'Nudges the right people to set up tools and inductions.',
      },
      {
        title: 'Update managers',
        detail: 'Shares a simple onboarding status without the chasing.',
      },
    ],
    guardrails: [
      'Escalates sensitive or disciplinary matters to HR',
      'Shares only role-appropriate information',
      'Logs every checklist step for audit',
    ],
    connects: ['Google Workspace / Microsoft 365', 'HRMS', 'Email', 'WhatsApp', 'Calendar'],
    timeline: '2–3 weeks',
    outcome:
      'Managers reclaim hours and new joiners feel set up from day one.',
  },
];

export function getAgentBySlug(slug: string | null): Agent | undefined {
  if (!slug) return undefined;
  return agents.find((agent) => agent.slug === slug);
}
