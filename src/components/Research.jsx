import { Icon } from './Icons.jsx';

export function Research({ research }) {
  const { education = [], publications = [], trials = [], media = [] } = research;
  if (!education.length && !publications.length && !trials.length && !media.length) return null;

  return (
    <section id="research" className="section">
      <div className="container">
        <header className="section-header">
          <span className="text-eyebrow">Academic &amp; research</span>
          <h2 className="section-header__title text-display-lg">Trained, published, peer-recognised.</h2>
          <p className="section-header__lede">
            Years of formal training, ongoing trial work, and writing for national publications.
          </p>
        </header>

        <div className="research-grid">
          <div>
            {education.length > 0 && (
              <>
                <h3 className="subhead">Education</h3>
                <ol className="timeline">
                  {education.map((e, i) => (
                    <li key={i} className="timeline__item">
                      <span className="timeline__year">{e.year}</span>
                      <h4 className="timeline__degree">{e.degree}</h4>
                      <span className="timeline__inst">{e.institution}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {trials.length > 0 && (
              <div style={{ marginTop: 'var(--space-12)' }}>
                <h3 className="subhead">Clinical trials</h3>
                <ul className="pub-list">
                  {trials.map((t, i) => (
                    <li key={i}>
                      <span className="pub-title">{t.title}</span>
                      <span className="pub-meta">
                        <span>Principal Investigator</span>
                        <span className="dot" />
                        <span>{t.year}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            {publications.length > 0 && (
              <>
                <h3 className="subhead">Selected publications</h3>
                <ul className="pub-list">
                  {publications.map((p, i) => (
                    <li key={i}>
                      {p.href ? (
                        <a href={p.href} className="pub-title" target="_blank" rel="noreferrer">{p.title}</a>
                      ) : (
                        <span className="pub-title">{p.title}</span>
                      )}
                      <span className="pub-meta">
                        <span>{p.journal}</span>
                        <span className="dot" />
                        <span>{p.year}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {media.length > 0 && (
              <div style={{ marginTop: 'var(--space-10)' }}>
                <h3 className="subhead">Media &amp; features</h3>
                <div className="media-grid">
                  {media.map((m, i) => (
                    <a key={i} href={m.href || '#'} className="media-card" target="_blank" rel="noreferrer">
                      <div className="media-card__outlet">{m.outlet}</div>
                      <h4 className="media-card__title">{m.title}</h4>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
