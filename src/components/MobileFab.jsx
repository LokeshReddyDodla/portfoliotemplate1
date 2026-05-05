import { useEffect, useState } from 'react';
import { Icon } from './Icons.jsx';

export function MobileFab({ href }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      className={`book-fab ${show ? 'book-fab--visible' : ''}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Book consultation"
    >
      <Icon name="arrow-right" size={16} /> Book consultation
    </a>
  );
}
