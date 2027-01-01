import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Logo, Spark } from './Logo';
import { site, telUrl, whatsappUrl } from '../data/site';

const exploreLinks = [
  { label: 'Agents', to: '/agents' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
];

const startLinks = [
  { label: 'Find my agent', to: '/#agent-finder' },
  { label: 'Start for ₹15,000', to: '/contact' },
  { label: 'Contact us', to: '/contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo light />
            <p className="site-footer__tagline">
              Custom AI agents that answer, act, and follow through—so your team can focus on the work that
              grows the business.
            </p>
            <div className="site-footer__parent">
              <span>A company of</span>
              <a
                href={site.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Zenblox Super Intelligence (opens in a new tab)"
              >
                <img
                  src="/zenblox-wordmark-white.png"
                  alt="Zenblox Super Intelligence"
                  width="132"
                  height="36"
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Explore</h3>
            <ul className="site-footer__links">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Get started</h3>
            <ul className="site-footer__links">
              {startLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp us <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col site-footer__col--contact">
            <h3 className="site-footer__heading">Talk to us</h3>
            <ul className="site-footer__contact">
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={telUrl()}>{site.contact.phoneDisplay}</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
            </ul>
            <ul className="site-footer__offices">
              {site.offices.map((office) => (
                <li key={office.city}>
                  <span className="site-footer__office-city">
                    <MapPin size={14} aria-hidden="true" />
                    {office.city}
                  </span>
                  <span>{office.lines.join(', ')}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.name}, a tradename of {site.parent}. All rights reserved.
          </p>
          <div className="site-footer__legal">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
            <span className="site-footer__made">
              Made in India <Spark size={12} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
