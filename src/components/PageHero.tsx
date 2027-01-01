import type { ReactNode } from 'react';
import { Spark } from './Logo';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}

export function PageHero({ eyebrow, title, lead, actions, children, compact = false }: PageHeroProps) {
  return (
    <section className={`page-hero${compact ? ' page-hero--compact' : ''}`}>
      <div className="page-hero__bg" aria-hidden="true">
        <span className="page-hero__glow page-hero__glow--blue" />
        <span className="page-hero__glow page-hero__glow--lime" />
        <Spark className="page-hero__spark page-hero__spark--one" size={42} />
        <Spark className="page-hero__spark page-hero__spark--two" size={22} />
        <Spark className="page-hero__spark page-hero__spark--three" size={28} />
      </div>
      <div className="container page-hero__inner">
        <span className="eyebrow">
          <Spark size={13} aria-hidden="true" />
          {eyebrow}
        </span>
        <h1 className="display page-hero__title">{title}</h1>
        {lead ? <p className="page-hero__lead">{lead}</p> : null}
        {actions ? <div className="page-hero__actions">{actions}</div> : null}
        {children}
      </div>
    </section>
  );
}
