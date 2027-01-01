import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, Clock3 } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';
import { Spark } from '../components/Logo';
import { deliverables, industries, phases, pillars } from '../data/content';

export function HowItWorksPage() {
  usePageMeta(
    'How it works — from first call to first win in weeks · MakeMyAgent by Zenblox',
    'See how MakeMyAgent takes a high-friction workflow from discovery to a live, human-guided AI agent in four clear phases. Flat ₹15,000 per agent, scope agreed upfront.',
  );

  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={
          <>
            From first call to first win, <span className="serif-accent">in weeks.</span>
          </>
        }
        lead="No six-month transformation. No rip-and-replace. We pick one high-friction workflow, build your agent around it, and get it working in the real world."
        actions={
          <>
            <Link to="/contact" className="btn btn--primary btn--lg">
              Start with one agent — ₹15,000
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href="#phases" className="btn btn--outline btn--lg">
              See the four phases
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </>
        }
      >
        <ul className="page-hero__facts" aria-label="Engagement facts">
          <li>Flat ₹15,000 per agent</li>
          <li>Scope agreed before we build</li>
          <li>Typical first version: 2–4 weeks</li>
        </ul>
      </PageHero>

      {/* ---------------------------------------------------------------- */}
      {/* Four phases                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="section phases" id="phases">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__main">
              <span className="eyebrow">The four phases</span>
              <h2 className="section-title">
                A proven path, without the <span className="serif-accent">big-bang</span> transformation.
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="section-lead">
                You always know what is happening, what comes next, and what you will get. Short
                review cycles keep the work grounded in how your team actually operates.
              </p>
            </div>
          </Reveal>

          <div className="phases__list">
            {phases.map((phase) => {
              const Icon = phase.icon;
              return (
                <Reveal key={phase.n}>
                  <article className="phase">
                    <div className="phase__meta">
                      <span className="phase__n" aria-hidden="true">
                        {phase.n}
                      </span>
                      <span className="phase__timing">
                        <Clock3 size={14} aria-hidden="true" />
                        {phase.timing}
                      </span>
                    </div>

                    <div className="phase__body">
                      <div className="phase__title-row">
                        <span className="phase__icon" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <h3>{phase.title}</h3>
                      </div>
                      <p className="phase__summary">{phase.summary}</p>
                      <ul className="phase__doing">
                        {phase.doing.map((item) => (
                          <li key={item}>
                            <span className="phase__tick" aria-hidden="true">
                              <Check size={12} strokeWidth={3} />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <aside className="phase__output">
                      <span className="micro">What you get</span>
                      <strong>{phase.output}</strong>
                      <p>{phase.outputDetail}</p>
                    </aside>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="phases__note">
            <Spark size={14} aria-hidden="true" />
            Timings are typical for a first version. Complex integrations, data access, or additional
            workflows can change the plan—we will always confirm the scope and timeline before we
            start.
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Deliverables                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--white deliverables">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <div className="section-head__center">
              <span className="eyebrow">What you get</span>
              <h2 className="section-title">Not just a chatbot in a box.</h2>
              <p className="section-lead">
                Every MakeMyAgent engagement includes the pieces that turn a clever demo into
                something your team can rely on.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="deliverables__grid">
              {deliverables.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="deliverable" key={item.title}>
                    <span className="icon-tile tint-blue" aria-hidden="true">
                      <Icon size={21} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Pillars                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="section pillars">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__main">
              <span className="eyebrow">Built for real operations</span>
              <h2 className="section-title">
                Enterprise discipline. <span className="serif-accent">Practical pace.</span>
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="section-lead">
                Your agent handles real customers and real data from day one. These three principles
                shape every decision we make—from the first workflow map to the final launch check.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="pillars__panel">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article className="pillar" key={pillar.title}>
                    <span className="pillar__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Industries                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--white industries">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__main">
              <span className="eyebrow">Where agents earn their keep</span>
              <h2 className="section-title">
                Built for businesses where <span className="serif-accent">follow-up is everything.</span>
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="section-lead">
                If your growth depends on responding quickly, quoting accurately, and remembering
                every open loop, an agent can probably help. These are some of the places we see it
                most.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="industries__grid">
              {industries.map((industry) => {
                const Icon = industry.icon;
                return (
                  <article className="industry" key={industry.title}>
                    <span className="industry__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{industry.title}</h3>
                      <p>{industry.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>

          <Reveal>
            <div className="industries__callout">
              <p>
                <strong>Not sure if your workflow fits?</strong> Tell us how it runs today. We&apos;ll
                tell you honestly whether an agent is worth it—and what a sensible first version
                looks like.
              </p>
              <Link to="/contact" className="btn btn--primary">
                Talk to us
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
