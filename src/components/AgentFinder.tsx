import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, Plug } from 'lucide-react';
import { finderOptions } from '../data/content';

export function AgentFinder() {
  const [activeId, setActiveId] = useState(finderOptions[0].id);
  const active = finderOptions.find((option) => option.id === activeId) ?? finderOptions[0];
  const ActiveIcon = active.icon;
  const isCustom = active.agentSlug === 'custom';

  const handleKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    const last = finderOptions.length - 1;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = index === last ? 0 : index + 1;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = index === 0 ? last : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = last;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveId(finderOptions[nextIndex].id);
    document.getElementById(`finder-tab-${finderOptions[nextIndex].id}`)?.focus();
  };

  return (
    <div className="finder">
      <div className="finder__side">
        <p className="finder__prompt">What&apos;s eating the most time?</p>
        <div className="finder__tabs" role="tablist" aria-label="Choose the work you want to hand off">
          {finderOptions.map((option, index) => {
            const Icon = option.icon;
            const selected = option.id === active.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                id={`finder-tab-${option.id}`}
                className={`finder__tab${selected ? ' is-active' : ''}`}
                aria-selected={selected}
                aria-controls="finder-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(option.id)}
                onKeyDown={(event) => handleKeys(event, index)}
              >
                <span className="finder__tab-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <span className="finder__tab-text">
                  <strong>{option.tab}</strong>
                  <small>{option.pick}</small>
                </span>
                <ArrowUpRight className="finder__tab-arrow" size={18} aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <p className="finder__side-note">
          Every agent is a flat <strong>₹15,000</strong>. We confirm the scope before any work begins.
        </p>
      </div>

      <div
        key={active.id}
        className="finder__panel"
        id="finder-panel"
        role="tabpanel"
        aria-labelledby={`finder-tab-${active.id}`}
      >
        <div className="finder__panel-top">
          <span className={`icon-tile icon-tile--lg tint-${isCustom ? 'blue' : 'lime'}`} aria-hidden="true">
            <ActiveIcon size={24} />
          </span>
          <div>
            <span className="micro">We&apos;d start here</span>
            <h3 className="finder__title">{active.title}</h3>
          </div>
        </div>

        <p className="finder__blurb">{active.blurb}</p>

        <div className="finder__flow-wrap">
          <span className="micro">How it would work</span>
          <ol className="finder__flow">
            {active.steps.map((step, index) => (
              <li key={step}>
                <span className="finder__flow-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="finder__meta">
          <div className="finder__meta-item">
            <span className="micro">
              <Plug size={13} aria-hidden="true" /> Plugs into
            </span>
            <p>{active.tools}</p>
          </div>
          <div className="finder__meta-item">
            <span className="micro">
              <Clock3 size={13} aria-hidden="true" /> Typical first version
            </span>
            <p>{active.timeline}</p>
          </div>
        </div>

        <div className="finder__actions">
          <Link to={`/contact?agent=${active.agentSlug}`} className="btn btn--primary btn--lg">
            {isCustom ? 'Tell us about your workflow' : 'Start with this agent'}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <span className="finder__actions-note">
            {isCustom ? 'We’ll tell you honestly if it’s a fit.' : '₹15,000 flat · Scope confirmed upfront'}
          </span>
        </div>
      </div>
    </div>
  );
}
