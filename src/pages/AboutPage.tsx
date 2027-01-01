import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock3,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CtaBand } from '../components/CtaBand';
import { Spark } from '../components/Logo';
import { parentCapabilities, values } from '../data/content';
import { site, telUrl, whatsappUrl } from '../data/site';

export function AboutPage() {
  usePageMeta(
    'About — a Zenblox Super Intelligence company · MakeMyAgent',
    'MakeMyAgent is a Zenblox Super Intelligence company, making production-grade AI agents practical for growing businesses—starting at a flat ₹15,000 per agent.',
  );

  return (
    <>
      <PageHero
        eyebrow="About MakeMyAgent"
        title={
          <>
            AI should do the work. <span className="serif-accent">Not just talk about it.</span>
          </>
        }
        lead="We're MakeMyAgent—a Zenblox Super Intelligence company built to make production-grade AI agents practical for growing businesses."
        actions={
          <>
            <Link to="/contact" className="btn btn--primary btn--lg">
              Start with one agent — ₹15,000
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <a href="#story" className="btn btn--outline btn--lg">
              Read our story
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </>
        }
      />

      {/* ---------------------------------------------------------------- */}
      {/* Story                                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="section about-story" id="story">
        <div className="container about-story__inner">
          <Reveal className="about-story__left">
            <span className="eyebrow">Our story</span>
            <h2 className="section-title">We started with a simple observation.</h2>
            <p className="about-story__pull">
              Technology should take work off your plate—
              <span className="serif-accent">not give you another dashboard to manage.</span>
            </p>
          </Reveal>

          <Reveal className="about-story__right" delay={100}>
            <p className="about-story__lead">
              Growing businesses don&apos;t lose momentum because they lack ambition. They lose it
              in the gaps—between the enquiry and the reply, the request and the quote, the promise
              and the follow-up.
            </p>
            <p>
              Zenblox Super Intelligence was built to close those gaps with production-grade AI
              agents, private search, and integrations that work in the real world. MakeMyAgent
              takes that same discipline and makes it practical for growing businesses: focused
              scopes, sensible timelines, and agents built around the way your team already works.
            </p>
            <p>
              That is also why we start with one agent at a flat ₹15,000. You should be able to see
              the quality of the work—not just the promise of it—before deciding how far to go.
            </p>

            <ul className="about-story__facts">
              <li>
                <span className="about-story__fact-icon" aria-hidden="true">
                  <Spark size={16} />
                </span>
                <div>
                  <strong>Flat ₹15,000 per agent</strong>
                  <span>A clear price to see real work in your business.</span>
                </div>
              </li>
              <li>
                <span className="about-story__fact-icon" aria-hidden="true">
                  <Clock3 size={16} />
                </span>
                <div>
                  <strong>First agents live in 2–4 weeks</strong>
                  <span>Short cycles, visible progress, no long black box.</span>
                </div>
              </li>
              <li>
                <span className="about-story__fact-icon" aria-hidden="true">
                  <HeartHandshake size={16} />
                </span>
                <div>
                  <strong>Human-guided by design</strong>
                  <span>Your team decides where the agent acts and where it asks.</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Values                                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--white about-values">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <div className="section-head__center">
              <span className="eyebrow">What we believe</span>
              <h2 className="section-title">
                Four principles behind <span className="serif-accent">every agent.</span>
              </h2>
              <p className="section-lead">
                They shape what we build, what we recommend, and what we will tell you not to do.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="values__grid">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <article className="value-card" key={value.n}>
                    <div className="value-card__top">
                      <span className="icon-tile tint-lime" aria-hidden="true">
                        <Icon size={21} />
                      </span>
                      <span className="value-card__n" aria-hidden="true">
                        {value.n}
                      </span>
                    </div>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Parent — Zenblox                                                 */}
      {/* ---------------------------------------------------------------- */}
      <section className="section about-parent">
        <div className="container">
          <Reveal>
            <div className="parent-panel">
              <div className="parent-panel__copy">
                <span className="eyebrow eyebrow--on-dark">
                  <Spark size={13} aria-hidden="true" />
                  Built on Zenblox
                </span>
                <h2 className="section-title section-title--light">
                  The same standards, <span className="serif-accent">applied to your size.</span>
                </h2>
                <p className="section-lead section-lead--light">
                  MakeMyAgent is a Zenblox Super Intelligence company. Zenblox builds autonomous
                  agents, private enterprise search, and conversational AI for organisations that
                  need their AI to work in production. We bring that same engineering discipline to
                  every MakeMyAgent engagement.
                </p>

                <ul className="parent-panel__caps">
                  {parentCapabilities.map((capability) => (
                    <li key={capability}>
                      <span aria-hidden="true">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {capability}
                    </li>
                  ))}
                </ul>

                <a
                  href={site.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light btn--lg"
                >
                  Visit zenblox.in
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>

              <div className="parent-panel__visual">
                <div className="parent-panel__logo-card">
                  <Spark className="parent-panel__spark parent-panel__spark--one" size={54} aria-hidden="true" />
                  <Spark className="parent-panel__spark parent-panel__spark--two" size={26} aria-hidden="true" />
                  <img
                    src="/zenblox-si-lockup-white.png"
                    alt="Zenblox SI — Autonomous Operations, Human-Guided"
                    width="208"
                    height="272"
                    loading="lazy"
                  />
                </div>
                <p className="parent-panel__caption">
                  <strong>Zenblox Super Intelligence</strong>
                  <span>Autonomous operations, human-guided.</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Team and offices                                                 */}
      {/* ---------------------------------------------------------------- */}
      <section className="section section--white about-team">
        <div className="container about-team__inner">
          <Reveal className="about-founder">
            <span className="eyebrow">Who you&apos;ll work with</span>
            <h2 className="section-title">
              Led by operators, <span className="serif-accent">backed by engineers.</span>
            </h2>

            <div className="founder-card">
              <span className="founder-card__avatar" aria-hidden="true">
                VS
              </span>
              <div>
                <strong>Viral Shah</strong>
                <span className="founder-card__role">
                  Founder &amp; CEO, {site.parent}
                </span>
                <p>
                  Viral leads Zenblox and works directly with clients on agent strategy and
                  deployment. Behind every MakeMyAgent is a team of engineers and enterprise AI
                  practitioners who build, test, and support your agent.
                </p>
              </div>
            </div>

            <p className="about-team__note">
              We work from Anand and Mumbai, with clients across India.
            </p>
          </Reveal>

          <Reveal className="about-offices" delay={100}>
            <span className="eyebrow">Where we are</span>
            <div className="about-offices__list">
              {site.offices.map((office) => (
                <article className="office-card" key={office.city}>
                  <span className="office-card__label">
                    <MapPin size={14} aria-hidden="true" />
                    {office.label}
                  </span>
                  <h3>{office.city}</h3>
                  {office.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </article>
              ))}
            </div>

            <div className="about-offices__contact">
              <a href={telUrl()} className="about-offices__contact-link">
                <Phone size={16} aria-hidden="true" />
                {site.contact.phoneDisplay}
              </a>
              <a href={`mailto:${site.contact.email}`} className="about-offices__contact-link">
                <Mail size={16} aria-hidden="true" />
                {site.contact.email}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="about-offices__contact-link"
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
