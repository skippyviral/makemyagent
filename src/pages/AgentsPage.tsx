import { useCallback, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock3 } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { AgentModal } from '../components/AgentModal';
import { CtaBand } from '../components/CtaBand';
import { Spark } from '../components/Logo';
import {
  agentCategories,
  agents,
  getAgentBySlug,
  type AgentCategory,
} from '../data/agents';

type Filter = 'All' | AgentCategory;

export function AgentsPage() {
  usePageMeta(
    'AI agents for sales, support, finance & operations · MakeMyAgent by Zenblox',
    'Explore MakeMyAgent’s AI agents for lead response, quoting, follow-ups, customer support, finance operations, procurement, reporting, and HR. Flat ₹15,000 per agent.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState<Filter>('All');

  const selectedAgent = getAgentBySlug(searchParams.get('agent')) ?? null;

  const openAgent = useCallback(
    (slug: string) => {
      setSearchParams({ agent: slug });
    },
    [setSearchParams],
  );

  const closeModal = useCallback(() => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.delete('agent');
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  const filteredAgents = filter === 'All' ? agents : agents.filter((agent) => agent.category === filter);

  const countFor = (category: Filter) =>
    category === 'All' ? agents.length : agents.filter((agent) => agent.category === category).length;

  return (
    <>
      <PageHero
        eyebrow="Agents"
        title={
          <>
            One business. A whole team of <span className="serif-accent">agents.</span>
          </>
        }
        lead="Start with the job that slows you down most. Each MakeMyAgent is built around one clearly defined workflow—then tuned to your tools, rules, and tone."
        actions={
          <>
            <Link to="/#agent-finder" className="btn btn--primary btn--lg">
              Find my best first agent
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--outline btn--lg">
              Start for ₹15,000
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </>
        }
      >
        <div className="page-hero__price">
          <span className="page-hero__price-badge">Flat fee</span>
          <span>
            <strong>₹15,000</strong> per agent · Scope agreed upfront · Add more only when it proves
            itself
          </span>
        </div>
      </PageHero>

      <section className="section catalog" aria-labelledby="catalog-title">
        <div className="container">
          <div className="catalog__top">
            <div>
              <span className="eyebrow">The catalogue</span>
              <h2 className="section-title catalog__title" id="catalog-title">
                Pick a job. We&apos;ll build the agent.
              </h2>
            </div>
            <p className="catalog__hint">
              Every engagement starts with a working session and a written scope. If your workflow
              does not fit one agent, we will tell you before you commit.
            </p>
          </div>

          <div className="catalog__bar">
            <div className="filter-chips" role="group" aria-label="Filter agents by category">
              {agentCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-chip${filter === category ? ' is-active' : ''}`}
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                  <span className="filter-chip__count" aria-hidden="true">
                    {countFor(category)}
                  </span>
                </button>
              ))}
            </div>
            <p className="catalog__count" aria-live="polite">
              Showing <strong>{filteredAgents.length}</strong> of {agents.length} agents
            </p>
          </div>

          <div className="catalog__grid">
            {filteredAgents.map((agent) => {
              const Icon = agent.icon;
              return (
                <article className="agent-card agent-card--catalog" key={agent.slug}>
                  <div className="agent-card__top">
                    <span className={`icon-tile tint-${agent.tint}`} aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="micro agent-card__cat">{agent.category}</span>
                  </div>
                  <h3 className="agent-card__title">{agent.name}</h3>
                  <p className="agent-card__short">{agent.short}</p>
                  <ul className="agent-card__handles">
                    {agent.handles.slice(0, 2).map((item) => (
                      <li key={item}>
                        <span className="agent-card__tick" aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="agent-card__foot">
                    <span className="agent-card__time">
                      <Clock3 size={14} aria-hidden="true" />
                      {agent.timeline}
                    </span>
                    <button
                      type="button"
                      className="agent-card__open"
                      onClick={() => openAgent(agent.slug)}
                      aria-label={`View blueprint for ${agent.name}`}
                    >
                      View blueprint
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <Reveal>
            <div className="team-custom catalog__custom">
              <div className="team-custom__copy">
                <span className="micro">Not seeing your workflow?</span>
                <h3>If it&apos;s repeatable, it can probably be an agent.</h3>
                <p>
                  Tell us how the work happens today. We&apos;ll tell you honestly whether it&apos;s
                  a fit—and what a sensible first version looks like.
                </p>
              </div>
              <div className="catalog__custom-actions">
                <Link to="/contact?agent=custom" className="btn btn--lime btn--lg">
                  Describe your workflow
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <span className="catalog__custom-note">
                  <Spark size={14} aria-hidden="true" /> Flat ₹15,000 per agent
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Still choosing? <span className="serif-accent">Start with a conversation.</span>
          </>
        }
        lead="Tell us where the week disappears. We'll point you to the smallest, most useful first agent—even if that means starting smaller than you expected."
      />

      <AgentModal agent={selectedAgent} onClose={closeModal} />
    </>
  );
}
