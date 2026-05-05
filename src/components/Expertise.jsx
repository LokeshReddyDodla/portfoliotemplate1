import { Icon } from './Icons.jsx';

export function Expertise({ expertise }) {
  const { primarySpecialty, services = [], philosophy, usp } = expertise;
  return (
    <section id="expertise" className="section">
      <div className="container">
        <header className="section-header">
          <span className="text-eyebrow">{primarySpecialty}</span>
          <h2 className="section-header__title text-display-lg">Clinical expertise</h2>
          <p className="section-header__lede">
            Conditions and procedures handled regularly. If yours isn’t listed, get in touch — most metabolic and endocrine concerns are in scope.
          </p>
        </header>

        {services.length >= 4 ? (
          <div className="services">
            {services.map(s => (
              <article key={s.title} className="service-card">
                <div className="service-card__icon"><Icon name={s.icon} size={24} /></div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc text-body-sm">{s.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <ul className="text-body" style={{ paddingLeft: '1.2em', margin: 0 }}>
            {services.map(s => (
              <li key={s.title} style={{ marginBottom: 8 }}>
                <strong style={{ color: 'var(--ink-900)' }}>{s.title}</strong> — {s.description}
              </li>
            ))}
          </ul>
        )}

        {philosophy && (
          <blockquote className="philosophy">{philosophy}</blockquote>
        )}

        {usp && (
          <div className="usp">
            <div>
              <h3 className="usp__title">{usp.title}</h3>
              <p className="usp__body text-body">{usp.body}</p>
            </div>
            {usp.linkHref && (
              <a className="btn btn--secondary usp__cta" href={usp.linkHref}>
                {usp.linkLabel || 'Learn more'} <Icon name="arrow-right" size={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
