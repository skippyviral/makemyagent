import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ShieldCheck, X } from 'lucide-react';
import type { Agent } from '../data/agents';
import { whatsappUrl } from '../data/site';
import { Spark } from './Logo';

interface AgentModalProps {
  agent: Agent | null;
  onClose: () => void;
}

export function AgentModal({ agent, onClose }: AgentModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!agent) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute('hidden'));

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [agent, onClose]);

  if (!agent) return null;

  const Icon = agent.icon;

  return createPortal(
    <div
      className="modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="agent-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="agent-modal-title"
        ref={dialogRef}
      >
        <button
          type="button"
          ref={closeRef}
          className="agent-modal__close"
          aria-label="Close agent blueprint"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="agent-modal__head">
          <span className={`icon-tile icon-tile--lg tint-${agent.tint}`} aria-hidden="true">
            <Icon size={24} />
          </span>
          <div>
            <span className="micro">
              {agent.category} · Agent blueprint
            </span>
            <h2 id="agent-modal-title" className="agent-modal__title">
              {agent.name}
            </h2>
          </div>
        </div>

        <p className="agent-modal__lead">{agent.short}</p>
        <p className="agent-modal__desc">{agent.description}</p>

        <div className="agent-modal__grid">
          <section className="agent-modal__section">
            <h3>What it handles</h3>
            <ul className="check-list">
              {agent.handles.map((item) => (
                <li key={item}>
                  <span className="check-list__icon" aria-hidden="true">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="agent-modal__section">
            <h3>Built-in guardrails</h3>
            <ul className="check-list">
              {agent.guardrails.map((item) => (
                <li key={item}>
                  <span className="check-list__icon check-list__icon--shield" aria-hidden="true">
                    <ShieldCheck size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="agent-modal__section">
          <h3>How it works</h3>
          <ol className="modal-steps">
            {agent.steps.map((step, index) => (
              <li key={step.title} className="modal-step">
                <span className="modal-step__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="agent-modal__meta">
          <div>
            <span className="micro">Typical first version</span>
            <strong>{agent.timeline}</strong>
          </div>
          <div>
            <span className="micro">Plugs into</span>
            <div className="tag-row">
              {agent.connects.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="agent-modal__outcome">
          <Spark size={18} aria-hidden="true" />
          <p>{agent.outcome}</p>
        </div>

        <div className="agent-modal__actions">
          <Link to={`/contact?agent=${agent.slug}`} className="btn btn--primary btn--lg">
            Build this agent — ₹15,000
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl(`Hi MakeMyAgent team, I'm interested in the ${agent.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
          >
            Ask on WhatsApp
          </a>
        </div>
        <p className="agent-modal__fine">
          Flat fee, scope confirmed upfront. Timelines are typical for a first version and depend on your
          systems and data.
        </p>
      </div>
    </div>,
    document.body,
  );
}
