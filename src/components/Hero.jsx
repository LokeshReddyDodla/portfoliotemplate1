import { Icon } from './Icons.jsx';

export function Hero({ identity, bookingHref, phone }) {
  const { fullName, postNoms, role, summary, headshotUrl } = identity;
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <ul className="hero__post-noms" aria-label="Credentials">
            {postNoms.map(p => <li key={p}>{p}</li>)}
          </ul>

          <h1 className="hero__name text-display-xl">{fullName}</h1>

          <p className="hero__role">
            {role.title}{role.institution ? ' · ' : ''}
            {role.institution && <span className="hero__role-institution">{role.institution}</span>}
          </p>

          <p className="hero__summary text-body-lg">{summary}</p>

          <div className="hero__ctas">
            <a className="btn btn--primary btn--lg" href={bookingHref}>
              Book consultation <Icon name="arrow-right" size={16} />
            </a>
            <a className="btn btn--ghost btn--lg" href={`tel:${phone.replace(/\s+/g, '')}`}>
              <Icon name="phone" size={16} /> Call clinic
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <span className="hero__decor" aria-hidden />
          {headshotUrl ? (
            <img
              className="hero__headshot"
              src={headshotUrl}
              alt={`Portrait of Dr. ${fullName}`}
              loading="eager"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          ) : (
            <div className="hero__headshot" role="img" aria-label={`${fullName.split(' ').map(n => n[0]).join('')}`} />
          )}
        </div>
      </div>
    </section>
  );
}
