import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { Logo, Spark } from './Logo';
import { site, whatsappUrl } from '../data/site';

const navItems = [
  { label: 'Agents', to: '/agents' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
];

export function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announce" role="region" aria-label="Launch offer">
        <div className="container announce__inner">
          <p className="announce__text">
            <span className="announce__dot" aria-hidden="true" />
            <span className="announce__long">
              Flat-fee launch: one custom AI agent for <strong>₹15,000</strong>. Scope agreed upfront.
            </span>
            <span className="announce__short">
              One custom AI agent. <strong>₹15,000</strong> flat.
            </span>
          </p>
          <Link to="/pricing" className="announce__link">
            See what&apos;s included <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <div className="container site-header__inner">
          <Logo onNavigate={closeMenu} />

          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link to="/contact" className="btn btn--primary btn--sm site-header__cta">
              Start for ₹15,000
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            <nav className="mobile-menu__nav" aria-label="Mobile">
              {navItems.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `mobile-menu__link${isActive ? ' is-active' : ''}`}
                  onClick={closeMenu}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {item.label}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="mobile-menu__actions">
              <Link to="/contact" className="btn btn--primary btn--lg btn--block" onClick={closeMenu}>
                Start with one agent — ₹15,000
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--lg btn--block"
                onClick={closeMenu}
              >
                WhatsApp us
                <Spark size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mobile-menu__contact">
              <a href={`tel:${site.contact.phoneTel}`}>
                <Phone size={15} aria-hidden="true" />
                {site.contact.phoneDisplay}
              </a>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
