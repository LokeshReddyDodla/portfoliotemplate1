import { Icon } from './Icons.jsx';

export function Footer({ identity, logistics }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__brand-name">Dr. {identity.fullName}</div>
            <p style={{ margin: 0, maxWidth: 400 }}>
              {identity.role.title}{identity.role.institution ? ` · ${identity.role.institution}` : ''}.
            </p>
          </div>

          <div>
            <h4 className="footer__col-title">Sections</h4>
            <ul>
              <li><a href="#expertise">Expertise</a></li>
              <li><a href="#impact">Impact</a></li>
              <li><a href="#research">Research</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">Connect</h4>
            <ul>
              {logistics.phone && <li><a href={`tel:${logistics.phone.replace(/\s+/g,'')}`}>{logistics.phone}</a></li>}
              {logistics.whatsapp && <li><a href={logistics.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>}
              {logistics.bookingHref && <li><a href={logistics.bookingHref} target="_blank" rel="noreferrer">Book online</a></li>}
            </ul>
          </div>
        </div>

        <div className="footer__legal">
          <span>© {year} Dr. {identity.fullName}. All rights reserved.</span>
          <span>Designed for clinical clarity.</span>
        </div>
      </div>
    </footer>
  );
}
