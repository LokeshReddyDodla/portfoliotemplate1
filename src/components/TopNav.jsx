import { useEffect, useState } from 'react';
import { Icon } from './Icons.jsx';

const LINKS = [
  { href: '#expertise', label: 'Expertise' },
  { href: '#impact', label: 'Impact' },
  { href: '#research', label: 'Research' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export function TopNav({ doctorName, bookingHref, initials }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map(l => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header className={`topnav ${scrolled ? 'topnav--scrolled' : ''}`}>
      <div className="container topnav__inner">
        <a href="#top" className="topnav__brand" aria-label={`Dr. ${doctorName}`}>
          <span className="topnav__logo" aria-hidden>{initials}</span>
          <span>Dr. {doctorName}</span>
        </a>

        <nav aria-label="Primary">
          <ul className="topnav__links">
            {LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="topnav__link"
                  aria-current={active === l.href ? 'true' : undefined}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={bookingHref} className="btn btn--primary topnav__cta">Book consultation</a>

        <button
          type="button"
          className="topnav__menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>

      {open && (
        <div className="container">
          <nav className="topnav__mobile" aria-label="Mobile navigation">
            {LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <a className="btn btn--primary" href={bookingHref} onClick={() => setOpen(false)}>
              Book consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
