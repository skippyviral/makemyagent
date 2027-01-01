import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Gauge,
  HeartHandshake,
  LockKeyhole,
  MessagesSquare,
  Plug,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { AgentWorkspaceDemo } from '../components/AgentWorkspaceDemo';
import { Marquee } from '../components/Marquee';
import { Reveal } from '../components/Reveal';
import { AgentFinder } from '../components/AgentFinder';
import { PriceSpotlight } from '../components/PriceSpotlight';
import { CtaBand } from '../components/CtaBand';
import { Faq } from '../components/Faq';
import { Spark } from '../components/Logo';
import { agents } from '../data/agents';
import { generalFaqs, painPoints, processSteps } from '../data/content';
import { whatsappUrl } from '../data/site';

const painIcons = [Clock3, Workflow, MessagesSquare];

export function HomePage() {
  usePageMeta(
    'MakeMyAgent by Zenblox — AI agents that actually do the work',
    'Custom AI agents for growing businesses. Start with one agent for a flat ₹15,000—human-guided, live in weeks, built by Zenblox Super Intelligence.',
  );

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="hero__glow hero__glow--blue" />
          <span className="hero__glow hero__glow--lime" />
          <span className="hero__glow hero__glow--orange" />
          <span className="hero__dots" />
          <Spark className="hero__spark hero__spark--one" size={34} />
          <Spark className="hero__spark hero__spark--two" size={20} />
        </div>

        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow hero__eyebrow">
              <Spark size={13} aria-hidden="true" />
              A Zenblox Super Intelligence company
            </span>

            <h1 className="hero__title">
              Hire an AI agent that <span className="serif-accent">actually</span> does the work.
            </h1>

            <p className="hero__lead">
              MakeMyAgent designs, builds, and runs custom AI agents for your busiest workflows. Start
              with one for a flat <strong>₹15,000</strong>—see it earn its place before you scale.
            </p>

            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary btn--lg">
                Get my agent — ₹15,000
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/how-it-works" className="btn btn--outline btn--lg">
                See how it works
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>

            <ul className="hero__trust" aria-label="Why start with MakeMyAgent">
              <li>
                <span className="hero__trust-check" aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </span>
                Flat ₹15,000 per agent
              </li>
              <li>
                <span className="hero__trust-check" aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </span>
                Live in 2–4 weeks
              </li>
              <li>
                <span className="hero__trust-check" aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </span>
                Human-guided, always
              </li>
            </ul>
          </div>

          <div className="hero__visual">
            <div className="hero__demo">
              <span className="hero__price-sticker" aria-hidden="true">
                <span>First agent</span>
                <strong>₹15,000 flat</strong>
              </span>
              <AgentWorkspaceDemo />
              <div className="hero__control-note">
                <span className="hero__control-icon" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <strong>You stay in control.</strong>
                  <span>Approvals, overrides, audit logs.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------------------------------------------------------------- */}
      {/* Problem                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="section problem">
        <div className="container problem__inner">
          <Reveal className="problem__copy">
            <span className="eyebrow">The daily leak</span>
            <h2 className="section-title">
              Your growth isn&apos;t blocked by strategy. It&apos;s blocked by{' '}
              <span className="serif-accent">follow-through.</span>
            </h2>
            <p className="section-lead">
              The moment a customer reaches out, the clock starts. When work depends on someone
              remembering to check, copy, paste, and chase—revenue quietly slips away.
            </p>
            <div className="problem__callout">
              <span className="problem__callout-icon" aria-hidden="true">
                <Spark size={18} />
              </span>
              <p>The fix isn&apos;t another app to check. It&apos;s an agent that does the checking.</p>
            </div>
          </Reveal>

          <div className="problem__cards">
            {painPoints.map((point, index) => {
              const Icon = painIcons[index];
              return (
                <Reveal
                  key={point.tag}
                  delay={index * 90}
                  className={`pain-card-wrap pain-card-wrap--${index + 1}`}
                >
                  <article className="pain-card">
                    <div className="pain-card__top">
                      <span className="micro">
                        0{index + 1} / {point.tag}
                      </span>
                      <span className="pain-card__icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="pain-card__title">{point.title}</h3>
                    <p className="pain-card__body">{point.body}</p>
                    <div className="pain-card__cost">
                      <span className="micro">What it costs you</span>
                      <span>{point.cost}</span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Agent team                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--team">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__main">
              <span className="eyebrow">Meet the team you don&apos;t have to manage</span>
              <h2 className="section-title">
                An agent for every job you keep <span className="serif-accent">re-doing.</span>
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="section-lead">
                Start with one workflow. Add more when you&apos;re ready. Every MakeMyAgent is built
                around your rules, your tools, and your tone—not a generic template.
              </p>
              <Link to="/agents" className="text-link">
                Explore all agents
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="team-grid">
              {agents.slice(0, 6).map((agent, index) => {
                const Icon = agent.icon;
                return (
                  <Link
                    key={agent.slug}
                    to={`/agents?agent=${agent.slug}`}
                    className="agent-card-link"
                    aria-label={`${agent.name} — see blueprint`}
                  >
                    <article className="agent-card">
                      <div className="agent-card__top">
                        <span className={`icon-tile tint-${agent.tint}`} aria-hidden="true">
                          <Icon size={22} />
                        </span>
                        <span className="agent-card__index" aria-hidden="true">
                          0{index + 1}
                        </span>
                      </div>
                      <span className="micro agent-card__cat">{agent.category}</span>
                      <h3 className="agent-card__title">{agent.name}</h3>
                      <p className="agent-card__short">{agent.short}</p>
                      <div className="agent-card__tags">
                        {agent.connects.slice(0, 3).map((tool) => (
                          <span className="tag" key={tool}>
                            {tool}
                          </span>
                        ))}
                        {agent.connects.length > 3 ? (
                          <span className="tag tag--more">+{agent.connects.length - 3}</span>
                        ) : null}
                      </div>
                      <span className="agent-card__link">
                        See blueprint
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </article>
                  </Link>
                );
              })}
            </div>
          </Reveal>

          <Reveal>
            <div className="team-custom">
              <div className="team-custom__copy">
                <span className="micro">Something else on your mind?</span>
                <h3>Not on the list? Good. Custom workflows are our favourite kind.</h3>
              </div>
              <Link to="/contact?agent=custom" className="btn btn--lime btn--lg">
                Tell us what you need
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Process                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="section process">
        <div className="container">
          <Reveal>
            <div className="process__panel">
              <div className="process__grid-lines" aria-hidden="true" />
              <div className="process__copy">
                <span className="eyebrow eyebrow--on-dark">
                  <Spark size={13} aria-hidden="true" />
                  How it works
                </span>
                <h2 className="section-title section-title--light">
                  From first call to first win,{' '}
                  <span className="serif-accent">without the drama.</span>
                </h2>
                <p className="section-lead section-lead--light">
                  No six-month transformation. No rip-and-replace. We pick one high-friction
                  workflow, build your agent around it, and get it working in the real world.
                </p>

                <div className="process__promise">
                  <span className="process__promise-icon" aria-hidden="true">
                    <Clock3 size={19} />
                  </span>
                  <div>
                    <strong>Typical first-agent timeline: 2–4 weeks.</strong>
                    <span>Fixed at ₹15,000. Scope agreed before we start.</span>
                  </div>
                </div>

                <Link to="/how-it-works" className="text-link text-link--light">
                  See the full process
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <ol className="process__steps">
                {processSteps.map((step) => (
                  <li className="process-step" key={step.n}>
                    <span className="process-step__n" aria-hidden="true">
                      {step.n}
                    </span>
                    <div className="process-step__body">
                      <div className="process-step__head">
                        <h3>{step.title}</h3>
                        <span className="process-step__time">{step.time}</span>
                      </div>
                      <p>{step.text}</p>
                      <span className="process-step__output">
                        <span className="micro">You get</span>
                        {step.output}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Agent Finder                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section finder-section" id="agent-finder">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <div className="section-head__center">
              <span className="eyebrow">Agent Finder</span>
              <h2 className="section-title">
                What should your first agent take off your plate?
              </h2>
              <p className="section-lead">
                Pick the work that&apos;s eating the most time. We&apos;ll show you the agent
                we&apos;d start with and how it would handle it.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <AgentFinder />
          </Reveal>
          <p className="finder-note">
            Timelines are typical for a first version and depend on scope and integrations. Still not
            sure?{' '}
            <Link to="/contact" className="text-link text-link--inline">
              Talk to us
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Flat pricing                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section pricing-spot" id="pricing-preview">
        <div className="container pricing-spot__inner">
          <Reveal className="pricing-spot__card">
            <PriceSpotlight />
          </Reveal>

          <Reveal className="pricing-spot__copy" delay={100}>
            <span className="eyebrow">Pricing, minus the guesswork</span>
            <h2 className="section-title">
              One agent. <span className="serif-accent">₹15,000 flat.</span>
            </h2>
            <p className="section-lead">
              We&apos;d rather earn your trust with one working agent than ask you to commit to a big
              programme you can&apos;t evaluate yet.
            </p>

            <ul className="value-list">
              <li>
                <span className="value-list__icon" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <strong>Start with your biggest bottleneck</strong>
                  <p>One agent, built around one clearly defined workflow—not a vague bundle.</p>
                </div>
              </li>
              <li>
                <span className="value-list__icon" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <strong>Know the scope before we start</strong>
                  <p>
                    We confirm what your agent will do—and what it won&apos;t—in writing, so there are
                    no surprises later.
                  </p>
                </div>
              </li>
              <li>
                <span className="value-list__icon" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <strong>Add more only when it earns it</strong>
                  <p>Every additional agent is the same flat fee. No lock-in, no surprise invoices.</p>
                </div>
              </li>
            </ul>

            <Link to="/pricing" className="text-link">
              See exactly what&apos;s included
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Trust / bento                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="section trust">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__main">
              <span className="eyebrow">Why MakeMyAgent</span>
              <h2 className="section-title">
                Built with enterprise rigour.{' '}
                <span className="serif-accent">Designed for your size.</span>
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="section-lead">
                You get the same production discipline Zenblox brings to complex enterprise
                deployments—shaped into a practical, fast-moving engagement for your team.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="bento">
              <article className="bento__card bento__card--human">
                <div className="bento__human-copy">
                  <span className="bento__icon bento__icon--on-blue" aria-hidden="true">
                    <HeartHandshake size={20} />
                  </span>
                  <h3>Human-guided by design.</h3>
                  <p>
                    Your agent acts with clear permissions, approval gates, and escalation rules.
                    It knows what it can do—and exactly when to ask a person.
                  </p>
                </div>
                <div className="approval-card" aria-hidden="true">
                  <div className="approval-card__head">
                    <span className="micro">Approval needed</span>
                    <span className="approval-card__status">1 step</span>
                  </div>
                  <strong>Quote QT-1042 · ₹1,28,400</strong>
                  <span className="approval-card__sub">12 items · GST included · Delivery by Friday</span>
                  <div className="approval-card__actions">
                    <span className="approval-card__btn approval-card__btn--primary">Approve &amp; send</span>
                    <span className="approval-card__btn">Edit</span>
                  </div>
                </div>
              </article>

              <article className="bento__card bento__card--data">
                <span className="bento__icon" aria-hidden="true">
                  <LockKeyhole size={20} />
                </span>
                <h3>Your data stays yours.</h3>
                <p>
                  Private deployment options, scoped access, and audit trails. Your business data is
                  never used to train public models.
                </p>
                <div className="bento__chips" aria-hidden="true">
                  <span>Scoped access</span>
                  <span>Audit log</span>
                  <span>Private deployment</span>
                  <span>Human approval</span>
                </div>
              </article>

              <article className="bento__card bento__card--stack">
                <span className="bento__icon" aria-hidden="true">
                  <Plug size={20} />
                </span>
                <h3>Fits your existing stack.</h3>
                <p>
                  We connect to your CRM, ERP, Tally, WhatsApp, email, spreadsheets, and custom
                  systems—without ripping anything out.
                </p>
                <div className="bento__chips bento__chips--stack" aria-hidden="true">
                  <span>WhatsApp</span>
                  <span>Tally</span>
                  <span>CRM</span>
                  <span>Google Sheets</span>
                  <span>Custom APIs</span>
                </div>
              </article>

              <article className="bento__card bento__card--measure">
                <span className="bento__icon" aria-hidden="true">
                  <Gauge size={20} />
                </span>
                <h3>Measured like a hire.</h3>
                <p>
                  We agree on the numbers that matter—response time, hours saved, conversion
                  lift—before we build, and report against them.
                </p>
                <div className="measure-bars" aria-hidden="true">
                  <div className="measure-bars__row">
                    <span>Response time</span>
                    <span className="measure-bars__track">
                      <span style={{ width: '88%' }} />
                    </span>
                  </div>
                  <div className="measure-bars__row">
                    <span>Hours saved</span>
                    <span className="measure-bars__track">
                      <span style={{ width: '74%' }} />
                    </span>
                  </div>
                  <div className="measure-bars__row">
                    <span>Follow-through</span>
                    <span className="measure-bars__track">
                      <span style={{ width: '94%' }} />
                    </span>
                  </div>
                </div>
              </article>

              <article className="bento__card bento__card--zenblox">
                <div>
                  <span className="micro bento__micro-light">A Zenblox Super Intelligence company</span>
                  <h3>Built by Zenblox.</h3>
                  <p>
                    Behind every MakeMyAgent is Zenblox&apos;s work in autonomous agents, enterprise
                    RAG, and production integrations.
                  </p>
                </div>
                <div className="bento__zenblox-foot">
                  <img
                    src="/zenblox-wordmark-white.png"
                    alt="Zenblox"
                    width="150"
                    height="41"
                    loading="lazy"
                  />
                  <a
                    href="https://www.zenblox.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-link--light"
                    aria-label="Visit Zenblox Super Intelligence (opens in a new tab)"
                  >
                    Visit zenblox.in
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* FAQ                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="section faq-section">
        <div className="container faq-layout">
          <Reveal className="faq-layout__intro">
            <span className="eyebrow">Good questions</span>
            <h2 className="section-title">
              Things people ask <span className="serif-accent">before saying yes.</span>
            </h2>
            <p className="section-lead">
              Still unsure? Send us a message on WhatsApp—we&apos;ll give you a straight answer, even
              if it&apos;s &ldquo;not yet&rdquo;.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              Ask on WhatsApp
              <Spark size={15} aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal className="faq-layout__list" delay={80}>
            <Faq items={generalFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
