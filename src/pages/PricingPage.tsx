import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check, Info } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { PriceSpotlight } from '../components/PriceSpotlight';
import { Faq } from '../components/Faq';
import { CtaBand } from '../components/CtaBand';
import { Spark } from '../components/Logo';
import {
  extraScopeExamples,
  oneAgentMeans,
  pricingFaqs,
  pricingReasons,
} from '../data/content';

const includedItems = [
  'Workflow mapping and a written scope',
  'Building and configuring one agent for one workflow',
  'Integrations for the core tools that workflow uses',
  'Guardrails, approvals, and escalation rules',
  'Testing, a controlled pilot, and team handover',
  'A clear view of how your agent is performing at launch',
];

export function PricingPage() {
  usePageMeta(
    'Pricing — flat ₹15,000 per AI agent · MakeMyAgent by Zenblox',
    'Simple, flat pricing: ₹15,000 per AI agent. One clearly defined workflow, scope agreed upfront, built around your tools—no lock-in, no hidden charges, no per-seat fees.',
  );

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            One flat price. <span className="serif-accent">₹15,000 per agent.</span>
          </>
        }
        lead="No enterprise price tag. No long lock-in. Start with one agent for a flat ₹15,000, see it work in your business, and then decide what comes next."
        actions={
          <>
            <Link to="/contact" className="btn btn--primary btn--lg">
              Start with one agent — ₹15,000
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href="#whats-included" className="btn btn--outline btn--lg">
              See what&apos;s included
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </>
        }
      >
        <ul className="page-hero__facts" aria-label="Pricing facts">
          <li>Flat ₹15,000 per agent</li>
          <li>Scope agreed upfront</li>
          <li>No lock-in, no per-seat fees</li>
        </ul>
      </PageHero>

      {/* ---------------------------------------------------------------- */}
      {/* Price spotlight + why flat                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="section price-main" id="whats-included">
        <div className="container price-main__inner">
          <Reveal className="price-main__card">
            <PriceSpotlight />
          </Reveal>

          <Reveal className="price-main__copy" delay={100}>
            <span className="eyebrow">Why we made it flat</span>
            <h2 className="section-title">
              We&apos;d rather earn your trust with{' '}
              <span className="serif-accent">one working agent.</span>
            </h2>
            <p className="section-lead">
              A big programme is hard to judge before you have seen anything work. So we flipped
              it: start with one real workflow, at one clear price, and let the results make the
              case for what comes next.
            </p>

            <div className="price-reasons">
              {pricingReasons.map((reason) => (
                <div className="price-reason" key={reason.n}>
                  <span className="price-reason__n" aria-hidden="true">
                    {reason.n}
                  </span>
                  <div>
                    <strong>{reason.title}</strong>
                    <p>{reason.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="price-main__note">
              <Spark size={18} aria-hidden="true" />
              <p>
                <strong>Need more than one agent?</strong> Each additional agent is also a flat
                ₹15,000, scoped separately. No bundle you have to buy upfront.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* What counts as one agent                                         */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--white one-agent">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <div className="section-head__center">
              <span className="eyebrow">What counts as one agent?</span>
              <h2 className="section-title">
                One job. One clear scope. <span className="serif-accent">One flat fee.</span>
              </h2>
              <p className="section-lead">
                An agent is not a vague bundle of automation. Here is how we draw the line, so you
                know exactly what you are paying for.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="one-agent__grid">
              {oneAgentMeans.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="one-agent__card" key={item.title}>
                    <span className="icon-tile icon-tile--lg tint-lime" aria-hidden="true">
                      <Icon size={23} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>

          <Reveal>
            <div className="one-agent__example">
              <span className="micro">A simple example</span>
              <p>
                <strong>Lead Response Agent — ₹15,000.</strong> Answers every enquiry on WhatsApp,
                email, and your website; qualifies it against your rules; and books a meeting or
                routes it to your team. If you later want every quote drafted automatically,
                that&apos;s a second agent—<strong>Quote &amp; Proposal Agent, ₹15,000</strong>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Included vs scoped separately                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="section scope">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <div className="section-head__center">
              <span className="eyebrow">No fine-print surprises</span>
              <h2 className="section-title">
                Know what&apos;s included—<span className="serif-accent">before you commit.</span>
              </h2>
              <p className="section-lead">
                Every scope is confirmed in writing. Here is what a standard ₹15,000 agent covers,
                and what we would flag separately before doing any work.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="scope__grid">
              <article className="scope__card scope__card--included">
                <div className="scope__head">
                  <span className="scope__icon scope__icon--included" aria-hidden="true">
                    <Check size={18} strokeWidth={3} />
                  </span>
                  <h3>Included in every ₹15,000 agent</h3>
                </div>
                <ul className="check-list">
                  {includedItems.map((item) => (
                    <li key={item}>
                      <span className="check-list__icon" aria-hidden="true">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="scope__card scope__card--extra">
                <div className="scope__head">
                  <span className="scope__icon scope__icon--extra" aria-hidden="true">
                    <Info size={18} />
                  </span>
                  <h3>Always agreed first, never a surprise</h3>
                </div>
                <p className="scope__intro">
                  Some workflows need more than a standard single-agent scope. Examples include:
                </p>
                <ul className="scope__extra-list">
                  {extraScopeExamples.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="scope__note">
                  If something falls outside the standard scope, we will explain why, give you a
                  separate quote, and only proceed once you approve it.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Pricing FAQ                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--white pricing-faq">
        <div className="container faq-layout">
          <Reveal className="faq-layout__intro">
            <span className="eyebrow">Pricing questions</span>
            <h2 className="section-title">
              Straight answers, <span className="serif-accent">no asterisks.</span>
            </h2>
            <p className="section-lead">
              If something is still unclear, ask us before you commit. A short WhatsApp message is
              often enough to know whether an agent makes sense for your workflow.
            </p>
            <Link to="/contact" className="btn btn--outline">
              Ask us a question
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal className="faq-layout__list" delay={80}>
            <Faq items={pricingFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Start small"
        title={
          <>
            Start with one agent. <span className="serif-accent">₹15,000 flat.</span>
          </>
        }
        lead="Tell us what's slowing you down. We'll map the workflow, confirm the scope, and show you exactly what your first agent will take off your plate."
      />
    </>
  );
}
