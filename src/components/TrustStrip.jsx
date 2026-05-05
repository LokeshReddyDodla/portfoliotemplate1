function formatPlus(n) {
  if (typeof n !== 'number') return n;
  if (n >= 1000) return n.toLocaleString('en-IN') + '+';
  return String(n);
}

export function TrustStrip({ impact }) {
  const { patientsTreated, yearsInPractice, extraStats = [] } = impact;
  const items = [
    { value: formatPlus(patientsTreated), label: 'Patients treated', sub: 'across India and abroad', featured: true },
    { value: yearsInPractice ? `${yearsInPractice}` : null, label: yearsInPractice === 1 ? 'Year in practice' : 'Years in practice' },
    ...extraStats.map(s => ({ value: formatPlus(s.value), label: s.label }))
  ].filter(i => i.value).slice(0, 4);

  if (!items.length) return null;

  return (
    <section className="trust" aria-label="Quick stats">
      <div className="container">
        <div className="trust__grid">
          {items.map((it, i) => (
            <div key={i} className={`trust__item ${it.featured ? 'trust__item--featured' : ''}`}>
              <span className="text-stat-num">{it.value}</span>
              <span className="text-stat-label">{it.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
