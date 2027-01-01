import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Spark } from '../components/Logo';

export function NotFoundPage() {
  usePageMeta(
    'Page not found · MakeMyAgent by Zenblox',
    'The page you are looking for could not be found. Explore MakeMyAgent’s AI agents or return to the homepage.',
  );

  return (
    <section className="not-found">
      <div className="not-found__bg" aria-hidden="true">
        <span className="not-found__glow" />
        <Spark className="not-found__spark not-found__spark--one" size={52} />
        <Spark className="not-found__spark not-found__spark--two" size={24} />
      </div>
      <div className="container not-found__inner">
        <span className="not-found__code" aria-hidden="true">
          4<span>0</span>4
        </span>
        <span className="eyebrow">Page not found</span>
        <h1 className="display not-found__title">
          This page took a <span className="serif-accent">day off.</span>
        </h1>
        <p className="not-found__lead">
          The link may be old, or the page may have moved. Your next agent is still right where you
          left it.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary btn--lg">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to home
          </Link>
          <Link to="/agents" className="btn btn--outline btn--lg">
            Explore agents
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
