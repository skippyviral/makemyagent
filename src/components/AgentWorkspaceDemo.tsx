import { useEffect, useState } from 'react';
import type { FocusEvent, KeyboardEvent } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import { demoTabs } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const STEP_INTERVAL = 620;
const CYCLE_DELAY = 7600;

export function AgentWorkspaceDemo() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = demoTabs[activeIndex];
  const ActiveIcon = active.icon;
  const stepCount = active.steps.length;
  const allDone = visibleSteps >= stepCount;

  // Reveal the workflow steps one at a time whenever the active tab changes.
  useEffect(() => {
    if (reducedMotion) {
      setVisibleSteps(stepCount);
      return;
    }

    setVisibleSteps(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setVisibleSteps(current);
      if (current >= stepCount) window.clearInterval(interval);
    }, STEP_INTERVAL);

    return () => window.clearInterval(interval);
  }, [activeIndex, reducedMotion, stepCount]);

  // Move to the next example after a pause, unless the visitor is engaging.
  useEffect(() => {
    if (reducedMotion || paused) return;

    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % demoTabs.length);
    }, CYCLE_DELAY);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, paused, reducedMotion]);

  const selectTab = (index: number) => {
    setActiveIndex(index);
  };

  const handleTabKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % demoTabs.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + demoTabs.length) % demoTabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = demoTabs.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    document.getElementById(`demo-tab-${demoTabs[nextIndex].id}`)?.focus();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget as Node | null;
    if (!next || !event.currentTarget.contains(next)) setPaused(false);
  };

  return (
    <div
      className="demo-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={handleBlur}
    >
      <div className="demo" aria-label="Illustrative MakeMyAgent workspace demo">
        <div className="demo__bar">
          <div className="demo__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="demo__path" aria-hidden="true">
            makemyagent / workspace
          </span>
          <span className="demo__online">
            <span className="pulse-dot" aria-hidden="true" />
            Agent online
          </span>
        </div>

        <div className="demo__tabs" role="tablist" aria-label="Example agent workflows">
          {demoTabs.map((tab, index) => {
            const Icon = tab.icon;
            const selected = index === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`demo-tab-${tab.id}`}
                className={`demo__tab${selected ? ' is-active' : ''}`}
                aria-selected={selected}
                aria-controls={`demo-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleTabKeys(event, index)}
              >
                <Icon size={15} aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          key={active.id}
          className="demo__panel"
          id={`demo-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`demo-tab-${active.id}`}
        >
          <div className="demo__event">
            <span className="demo__event-icon" aria-hidden="true">
              <ActiveIcon size={19} />
            </span>
            <div className="demo__event-text">
              <span className="demo__channel">{active.channel}</span>
              <h3 className="demo__event-title">{active.title}</h3>
            </div>
            <span className="demo__badge">{active.badge}</span>
          </div>

          <blockquote className="demo__message">{active.message}</blockquote>

          <div className="demo__steps-wrap">
            <div className="demo__steps-head">
              <span>What the agent is doing</span>
              <span className="demo__steps-count" aria-hidden="true">
                {Math.min(visibleSteps, stepCount)}/{stepCount}
              </span>
            </div>
            <ol className="demo__steps">
              {active.steps.map((step, index) => {
                const done = index < visibleSteps;
                const current = index === visibleSteps && !allDone;
                return (
                  <li
                    key={step.label}
                    className={`demo__step${done ? ' is-done' : ''}${current ? ' is-current' : ''}`}
                  >
                    <span className="demo__step-icon" aria-hidden="true">
                      {done ? (
                        <Check size={13} strokeWidth={3} />
                      ) : current ? (
                        <LoaderCircle size={14} className="spin" />
                      ) : (
                        <span className="demo__step-dot" />
                      )}
                    </span>
                    <span className="demo__step-label">{step.label}</span>
                    <span className="demo__step-result">
                      {done ? step.result : current ? 'Working…' : '—'}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className={`demo__result${allDone ? ' is-done' : ''}`}>
            <div className="demo__result-main">
              <span className="demo__result-icon" aria-hidden="true">
                {allDone ? <Check size={14} strokeWidth={3} /> : <LoaderCircle size={14} className="spin" />}
              </span>
              <span>{allDone ? active.result : 'Agent is on it…'}</span>
            </div>
            <span className="demo__result-time" aria-hidden="true">
              {allDone ? active.timing : '···'}
            </span>
            <span className="demo__result-note" aria-hidden="true">
              {allDone ? active.note : 'In progress'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
