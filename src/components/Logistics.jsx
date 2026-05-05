import { Icon } from './Icons.jsx';

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export function Logistics({ logistics }) {
  const { address = [], hours = [], phone, whatsapp, bookingHref, social = [] } = logistics;
  const todayKey = DAYS[new Date().getDay()];

  return (
    <section id="contact" className="section">
      <div className="container">
        <header className="section-header">
          <span className="text-eyebrow">Logistics &amp; booking</span>
          <h2 className="section-header__title text-display-lg">Visit, call, or book online.</h2>
        </header>

        <div className="logistics-grid">
          <div className="contact-info">
            {address.length > 0 && (
              <div>
                <h3 className="subhead" style={{ marginBottom: 'var(--space-4)' }}>Clinic</h3>
                <address className="address">
                  <div className="address__line-1">{address[0]}</div>
                  {address.slice(1).map((l, i) => (<div key={i} className="address__line">{l}</div>))}
                </address>
                <a
                  className="address__directions"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(', '))}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <Icon name="arrow-right" size={14} />
                </a>
              </div>
            )}

            {hours.length > 0 && (
              <div>
                <h3 className="subhead" style={{ marginBottom: 'var(--space-4)' }}>Consultation hours</h3>
                <table className="hours" aria-label="Consultation hours">
                  <tbody>
                    {hours.map((row, i) => {
                      const isToday = row.day === todayKey;
                      return (
                        <tr key={i} data-today={isToday ? 'true' : undefined}>
                          <td className="hours__day">{row.day}</td>
                          <td className={`hours__time ${row.hours ? '' : 'hours__time--closed'}`}>
                            {row.hours || '— Closed'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="contact-buttons">
              {bookingHref && (
                <a className="btn btn--primary btn--lg" href={bookingHref} target="_blank" rel="noreferrer">
                  Book online <Icon name="arrow-right" size={16} />
                </a>
              )}
              {whatsapp && (
                <a className="btn btn--secondary btn--lg" href={whatsapp} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={16} /> WhatsApp the clinic
                </a>
              )}
              {phone && (
                <a className="btn btn--ghost btn--lg" href={`tel:${phone.replace(/\s+/g,'')}`}>
                  <Icon name="phone" size={16} /> {phone}
                </a>
              )}
            </div>

            {social.length > 0 && (
              <div>
                <h3 className="subhead" style={{ marginBottom: 'var(--space-4)' }}>Follow</h3>
                <div className="social-row">
                  {social.map((s, i) => (
                    <a key={i} href={s.href} aria-label={s.platform} target="_blank" rel="noreferrer">
                      <Icon name={s.platform} size={18} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="map-card" aria-hidden>
              <span className="map-card__pin"><Icon name="pin" size={28} /></span>
              <span className="map-card__label">{address[0]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
