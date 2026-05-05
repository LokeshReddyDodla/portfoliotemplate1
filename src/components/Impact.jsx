function formatPlus(n) {
  if (typeof n !== 'number') return n;
  if (n >= 1000) return n.toLocaleString('en-IN') + '+';
  return String(n);
}

export function Impact({ impact }) {
  const { patientsTreated, yearsInPractice, extraStats = [], awards = [] } = impact;

  const tiles = [
    patientsTreated && { value: formatPlus(patientsTreated), label: 'Patients treated', featured: true },
    yearsInPractice && { value: yearsInPractice, label: yearsInPractice === 1 ? 'Year in practice' : 'Years in practice' },
    ...extraStats.map(s => ({ value: formatPlus(s.value), label: s.label }))
  ].filter(Boolean).slice(0, 4);

  if (!tiles.length && !awards.length) return null;

  return (
    <section id="impact" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="text-eyebrow">Impact &amp; authority</span>
          <h2 className="section-header__title text-display-lg">Numbers, awards, and a track record you can verify.</h2>
        </header>

        {tiles.length > 0 && (
          <div className="impact-stats">
            {tiles.map((t, i) => (
              <div key={i} className={`stat-tile ${t.featured ? 'stat-tile--featured' : ''}`}>
                <span className="text-stat-num" style={{ display: 'block', marginBottom: 6 }}>{t.value}</span>
                <span className="text-stat-label">{t.label}</span>
              </div>
            ))}
          </div>
        )}

        {awards.length > 0 && (
          <>
            <h3 className="subhead">Awards &amp; honours</h3>
            <ul className="awards-list">
              {awards.map((a, i) => (
                <li key={i} className="award-row">
                  <span className="award-row__year">{a.year}</span>
                  <h4 className="award-row__title">{a.title}</h4>
                  <span className="award-row__body">{a.body}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
