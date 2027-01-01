import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { pricingIncludes } from '../data/content';
import { Spark } from './Logo';

interface PriceSpotlightProps {
  ctaLabel?: string;
  ctaTo?: string;
}

export function PriceSpotlight({
  ctaLabel = 'Start with one agent',
  ctaTo = '/contact',
}: PriceSpotlightProps) {
  return (
    <div className="price-spotlight">
      <Spark className="price-spotlight__spark price-spotlight__spark--one" size={180} aria-hidden="true" />
      <Spark className="price-spotlight__spark price-spotlight__spark--two" size={58} aria-hidden="true" />

      <div className="price-spotlight__top">
        <span className="price-spotlight__tag">Your first MakeMyAgent</span>
        <span className="price-spotlight__badge">Flat fee</span>
      </div>

      <div className="price-spotlight__amount" aria-label="₹15,000 per agent">
        <span className="price-spotlight__currency" aria-hidden="true">
          ₹
        </span>
        <span className="price-spotlight__number" aria-hidden="true">
          15,000
        </span>
        <span className="price-spotlight__per" aria-hidden="true">
          / agent
        </span>
      </div>

      <p className="price-spotlight__sub">One flat fee. Scope agreed upfront.</p>

      <ul className="price-spotlight__list">
        {pricingIncludes.map((item) => (
          <li key={item}>
            <span className="price-spotlight__check" aria-hidden="true">
              <Check size={13} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <Link to={ctaTo} className="btn btn--ink btn--lg btn--block price-spotlight__cta">
        {ctaLabel}
        <ArrowUpRight size={18} aria-hidden="true" />
      </Link>
      <p className="price-spotlight__fine">No lock-in. No surprise invoices.</p>
    </div>
  );
}
