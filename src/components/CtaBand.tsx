import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Spark } from './Logo';
import { whatsappUrl } from '../data/site';

interface CtaBandProps {
  eyebrow?: string;
  title?: ReactNode;
  lead?: string;
  fine?: string;
}

export function CtaBand({
  eyebrow = 'Ready when you are',
  title,
  lead = "Tell us what's slowing you down. In a 30-minute working session, we'll map the workflow and show you what an agent can take off your plate.",
  fine = 'Flat ₹15,000 per agent · Scope agreed upfront · No lock-in',
}: CtaBandProps) {
  return (
    <section className="cta-section" aria-label="Get started with MakeMyAgent">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__art" aria-hidden="true">
            <span className="cta-band__ring cta-band__ring--one" />
            <span className="cta-band__ring cta-band__ring--two" />
            <span className="cta-band__ring cta-band__ring--three" />
            <Spark className="cta-band__spark cta-band__spark--one" size={46} />
            <Spark className="cta-band__spark cta-band__spark--two" size={22} />
            <Spark className="cta-band__spark cta-band__spark--three" size={30} />
          </div>
          <div className="cta-band__content">
            <span className="eyebrow eyebrow--on-dark">
              <Spark size={13} aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="cta-band__title">
              {title ?? (
                <>
                  Your next hire doesn&apos;t <span className="serif-accent">need a desk.</span>
                </>
              )}
            </h2>
            <p className="cta-band__lead">{lead}</p>
            <div className="cta-band__actions">
              <Link to="/contact" className="btn btn--light btn--lg">
                Start with one agent — ₹15,000
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl(
                  "Hi MakeMyAgent team, I'd like to explore an AI agent for my business. Could we talk?",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost-light btn--lg"
              >
                WhatsApp us
              </a>
            </div>
            <p className="cta-band__fine">{fine}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
