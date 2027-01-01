import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Spark } from '../components/Logo';
import { agents, getAgentBySlug } from '../data/agents';
import { mailtoUrl, site, telUrl, whatsappUrl } from '../data/site';

const DEFAULT_INTEREST = 'Not sure yet — help me choose';

const interestOptions = [
  DEFAULT_INTEREST,
  ...agents.map((agent) => agent.name),
  'A custom workflow',
  'More than one agent',
];

const workflowOptions = [
  'Lead response',
  'Quotes & proposals',
  'Follow-ups',
  'Customer support',
  'Order or dispatch updates',
  'Invoicing & reconciliation',
  'Procurement & reorders',
  'Reporting',
  'HR & onboarding',
  'Something else',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  workflows: string[];
  details: string;
}

type FieldName = 'name' | 'email' | 'company' | 'details';
type FormErrors = Partial<Record<FieldName, string>>;

interface PreparedBrief {
  message: string;
  subject: string;
  whatsappHref: string;
  mailtoHref: string;
}

function interestFromParam(agentParam: string | null): string {
  if (!agentParam) return DEFAULT_INTEREST;
  if (agentParam === 'custom') return 'A custom workflow';
  return getAgentBySlug(agentParam)?.name ?? DEFAULT_INTEREST;
}

function buildBrief(form: FormState): PreparedBrief {
  const workflows = form.workflows.length > 0 ? form.workflows.join(', ') : 'Not specified yet';
  const phone = form.phone.trim() || 'Not provided';
  const message = [
    'New MakeMyAgent brief',
    '',
    `Name: ${form.name.trim()}`,
    `Company: ${form.company.trim()}`,
    `Email: ${form.email.trim()}`,
    `Phone / WhatsApp: ${phone}`,
    `Interested in: ${form.interest}`,
    `Workflow(s): ${workflows}`,
    '',
    "What's happening today:",
    form.details.trim(),
    '',
    'Sent from the MakeMyAgent website brief builder.',
  ].join('\n');

  const subject = `MakeMyAgent brief — ${form.company.trim() || form.name.trim()}`;

  return {
    message,
    subject,
    whatsappHref: whatsappUrl(message),
    mailtoHref: mailtoUrl(subject, message),
  };
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

export function ContactPage() {
  usePageMeta(
    'Start a project — tell us what to automate · MakeMyAgent by Zenblox',
    'Tell us which workflow you want off your plate. Build a pre-filled brief and send it by WhatsApp or email. Flat ₹15,000 per agent, scope confirmed upfront.',
  );

  const [searchParams] = useSearchParams();
  const agentParam = searchParams.get('agent');

  const [form, setForm] = useState<FormState>(() => ({
    name: '',
    email: '',
    company: '',
    phone: '',
    interest: interestFromParam(agentParam),
    workflows: [],
    details: '',
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [brief, setBrief] = useState<PreparedBrief | null>(null);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const resultRef = useRef<HTMLDivElement>(null);

  // If someone arrives with a different ?agent= value while already on the page.
  useEffect(() => {
    setForm((previous) => ({
      ...previous,
      interest: interestFromParam(agentParam),
    }));
  }, [agentParam]);

  useEffect(() => {
    if (!brief) return;
    const node = resultRef.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [brief]);

  const selectedAgent = useMemo(() => {
    if (!agentParam || agentParam === 'custom') return null;
    return getAgentBySlug(agentParam) ?? null;
  }, [agentParam]);

  const updateField = (field: 'name' | 'email' | 'company' | 'phone' | 'interest' | 'details', value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    if (field !== 'phone' && field !== 'interest' && errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const toggleWorkflow = (item: string) => {
    setForm((previous) => ({
      ...previous,
      workflows: previous.workflows.includes(item)
        ? previous.workflows.filter((entry) => entry !== item)
        : [...previous.workflows, item],
    }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!form.email.trim()) {
      next.email = 'Please add an email address so we can reply.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'That email address does not look right. Please check it.';
    }
    if (!form.company.trim()) next.company = 'Please add your company or business name.';
    if (form.details.trim().length < 20) {
      next.details = 'Tell us a little more about the workflow—at least 20 characters.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    const firstError = (Object.keys(nextErrors) as FieldName[]).find((key) => nextErrors[key]);
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setCopyStatus('idle');
    setBrief(buildBrief(form));
  };

  const handleCopy = async () => {
    if (!brief) return;
    const ok = await copyText(brief.message);
    setCopyStatus(ok ? 'copied' : 'failed');
  };

  const handleEdit = () => {
    setBrief(null);
    setCopyStatus('idle');
    window.setTimeout(() => document.getElementById('details')?.focus(), 0);
  };

  return (
    <>
      <PageHero
        compact
        eyebrow="Start a conversation"
        title={
          <>
            Tell us what&apos;s <span className="serif-accent">eating your week.</span>
          </>
        }
        lead="Share a little about the workflow you'd like off your plate. We'll come back with a clear next step—and an honest view of whether an agent is worth it."
      >
        <ul className="page-hero__facts" aria-label="What to expect">
          <li>Flat ₹15,000 per agent</li>
          <li>Scope confirmed before we start</li>
          <li>No pressure, no jargon</li>
        </ul>
      </PageHero>

      <section className="section contact-section">
        <div className="container contact__inner">
          <Reveal className="contact__form-card">
            {brief ? (
              <div className="brief-result" ref={resultRef} tabIndex={-1}>
                <span className="brief-result__icon" aria-hidden="true">
                  <Check size={22} strokeWidth={3} />
                </span>
                <span className="eyebrow">Brief ready</span>
                <h2 className="brief-result__title">One last step—send it our way.</h2>
                <p className="brief-result__lead">
                  This website doesn&apos;t store or transmit your details. Choose how you&apos;d
                  like to send your brief—everything is pre-filled for you.
                </p>

                <div className="brief-result__actions">
                  <a
                    href={brief.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--lg"
                  >
                    Send on WhatsApp
                    <MessageCircle size={18} aria-hidden="true" />
                  </a>
                  <a href={brief.mailtoHref} className="btn btn--ink btn--lg">
                    Open email draft
                    <Mail size={18} aria-hidden="true" />
                  </a>
                </div>

                <div className="brief-result__secondary">
                  <button type="button" className="text-link text-link--button" onClick={handleCopy}>
                    {copyStatus === 'copied'
                      ? 'Copied to clipboard'
                      : copyStatus === 'failed'
                        ? 'Copy failed—select the text below'
                        : 'Copy brief'}
                    {copyStatus === 'copied' ? <Check size={15} aria-hidden="true" /> : null}
                  </button>
                  <button type="button" className="text-link text-link--button" onClick={handleEdit}>
                    Edit details
                  </button>
                </div>

                <div className="brief-result__preview">
                  <span className="micro">Your brief</span>
                  <pre>{brief.message}</pre>
                </div>

                <p className="brief-result__fine">
                  Sending by WhatsApp opens a chat with our team at {site.contact.phoneDisplay}.
                  Sending by email opens your default mail app with the brief addressed to{' '}
                  {site.contact.email}.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__head">
                  <span className="eyebrow">Your brief</span>
                  <h2 className="section-title contact-form__title">
                    What should your first agent take off your plate?
                  </h2>
                  <p className="contact-form__intro">
                    A few quick details are enough. Fields marked <span aria-hidden="true">*</span>
                    <span className="sr-only">with an asterisk</span> are required.
                  </p>
                </div>

                {selectedAgent ? (
                  <div className="contact-form__selected">
                    <Spark size={16} aria-hidden="true" />
                    <p>
                      You&apos;re asking about the <strong>{selectedAgent.name}</strong>. Its
                      typical first version takes {selectedAgent.timeline}.
                    </p>
                  </div>
                ) : null}

                <div className="form-row">
                  <div className={`field${errors.name ? ' has-error' : ''}`}>
                    <label htmlFor="name">
                      Your name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Ananya Sharma"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name ? (
                      <p className="field__error" id="name-error" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className={`field${errors.email ? ' has-error' : ''}`}>
                    <label htmlFor="email">
                      Work email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email ? (
                      <p className="field__error" id="email-error" role="alert">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="form-row">
                  <div className={`field${errors.company ? ' has-error' : ''}`}>
                    <label htmlFor="company">
                      Company <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="e.g. Shree Coatings"
                      value={form.company}
                      onChange={(event) => updateField('company', event.target.value)}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'company-error' : undefined}
                    />
                    {errors.company ? (
                      <p className="field__error" id="company-error" role="alert">
                        {errors.company}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="phone">
                      Phone / WhatsApp <span className="field__optional">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="+91"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="interest">What are you interested in?</label>
                  <div className="select-wrap">
                    <select
                      id="interest"
                      name="interest"
                      value={form.interest}
                      onChange={(event) => updateField('interest', event.target.value)}
                    >
                      {interestOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset className="field field--chips">
                  <legend>
                    Which work should we take off your plate?{' '}
                    <span className="field__optional">(pick any)</span>
                  </legend>
                  <div className="chip-group">
                    {workflowOptions.map((option) => {
                      const active = form.workflows.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          className={`choice-chip${active ? ' is-active' : ''}`}
                          aria-pressed={active}
                          onClick={() => toggleWorkflow(option)}
                        >
                          {active ? <Check size={13} strokeWidth={3} aria-hidden="true" /> : null}
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className={`field${errors.details ? ' has-error' : ''}`}>
                  <label htmlFor="details">
                    What does the workflow look like today? <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    placeholder="e.g. Leads come in on WhatsApp and IndiaMART. Our team replies manually, checks stock in Tally, and sends quotes from a spreadsheet. It usually takes two days."
                    value={form.details}
                    onChange={(event) => updateField('details', event.target.value)}
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={errors.details ? 'details-error details-help' : 'details-help'}
                  />
                  <p className="field__help" id="details-help">
                    A sentence or two is plenty. Mention the tools you use if you can.
                  </p>
                  {errors.details ? (
                    <p className="field__error" id="details-error" role="alert">
                      {errors.details}
                    </p>
                  ) : null}
                </div>

                <button type="submit" className="btn btn--primary btn--lg btn--block contact-form__submit">
                  Prepare my brief
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>

                <p className="contact-form__privacy">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>
                    We only use these details to respond to your enquiry. Nothing is sent until you
                    choose WhatsApp or email on the next step. Read our{' '}
                    <Link to="/privacy">privacy policy</Link>.
                  </span>
                </p>
              </form>
            )}
          </Reveal>

          <Reveal className="contact__info" delay={100}>
            <div className="contact__info-card contact__info-card--direct">
              <span className="eyebrow">Prefer to skip the form?</span>
              <h2 className="contact__info-title">Talk to a person.</h2>
              <p>
                Send a message on WhatsApp or give us a call. Tell us what&apos;s slowing you down
                and we&apos;ll take it from there.
              </p>
              <div className="contact__direct-actions">
                <a
                  href={whatsappUrl("Hi MakeMyAgent team, I'd like to explore an AI agent for my business.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--block"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  WhatsApp us
                </a>
                <a href={telUrl()} className="btn btn--outline btn--block">
                  <Phone size={17} aria-hidden="true" />
                  {site.contact.phoneDisplay}
                </a>
              </div>
              <a href={`mailto:${site.contact.email}`} className="contact__email">
                <Mail size={16} aria-hidden="true" />
                {site.contact.email}
              </a>
            </div>

            <div className="contact__info-card">
              <span className="eyebrow">What happens next</span>
              <ol className="contact-next">
                <li>
                  <span className="contact-next__n" aria-hidden="true">
                    01
                  </span>
                  <div>
                    <strong>We read your brief</strong>
                    <p>We look at the workflow, your tools, and what&apos;s slowing things down.</p>
                  </div>
                </li>
                <li>
                  <span className="contact-next__n" aria-hidden="true">
                    02
                  </span>
                  <div>
                    <strong>A 30-minute working session</strong>
                    <p>We map the workflow together and tell you honestly whether an agent fits.</p>
                  </div>
                </li>
                <li>
                  <span className="contact-next__n" aria-hidden="true">
                    03
                  </span>
                  <div>
                    <strong>Clear scope, flat fee</strong>
                    <p>
                      If it makes sense, you get a written scope and timeline. First agent: ₹15,000
                      flat.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="contact__info-card contact__info-card--offices">
              <span className="eyebrow">Our offices</span>
              <div className="contact-offices">
                {site.offices.map((office) => (
                  <div className="contact-office" key={office.city}>
                    <span className="contact-office__city">
                      <MapPin size={15} aria-hidden="true" />
                      {office.city}
                    </span>
                    <p>{office.lines.join(', ')}</p>
                  </div>
                ))}
              </div>
              <p className="contact__hours">
                <Clock3 size={14} aria-hidden="true" />
                Monday–Saturday · 10:00 am – 7:00 pm IST
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
