import type { ReactNode } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Spark } from '../components/Logo';

export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  usePageMeta(`${title} · MakeMyAgent by Zenblox`, `${title} for the MakeMyAgent website, a Zenblox Super Intelligence company.`);

  return (
    <article className="legal">
      <div className="container legal__inner">
        <header className="legal__head">
          <span className="eyebrow">
            <Spark size={13} aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="display legal__title">{title}</h1>
          <p className="legal__updated">Last updated: {updated}</p>
        </header>
        <div className="legal__body">{children}</div>
      </div>
    </article>
  );
}
