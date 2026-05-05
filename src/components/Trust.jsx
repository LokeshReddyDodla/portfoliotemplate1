import { useState, useId } from 'react';
import { Icon } from './Icons.jsx';

export function Trust({ trust }) {
  const { faqs = [], tips = [] } = trust;
  const [openIdx, setOpenIdx] = useState(0);
  const baseId = useId();

  if (!faqs.length && !tips.length) return null;

  return (
    <section id="faq" className="section section--alt">
      <div className="container">
        <header className="section-header">
          <span className="text-eyebrow">Patient trust</span>
          <h2 className="section-header__title text-display-lg">The questions I get most often.</h2>
          <p className="section-header__lede">
            If your question isn’t here, write to the clinic — most replies come back within a working day.
          </p>
        </header>

        {faqs.length > 0 && (
          <div className="faq" role="list">
            {faqs.map((f, i) => {
              const open = openIdx === i;
              return (
                <div key={i} className="faq__row" data-open={open ? 'true' : 'false'} role="listitem">
                  <button
                    type="button"
                    className="faq__trigger"
                    aria-expanded={open}
                    aria-controls={`${baseId}-panel-${i}`}
                    id={`${baseId}-trigger-${i}`}
                    onClick={() => setOpenIdx(open ? -1 : i)}
                  >
                    <span>{f.question}</span>
                    <span className="faq__chevron" aria-hidden><Icon name="chevron-down" size={14} /></span>
                  </button>
                  <div
                    className="faq__panel"
                    id={`${baseId}-panel-${i}`}
                    role="region"
                    aria-labelledby={`${baseId}-trigger-${i}`}
                  >
                    <div className="faq__panel-inner">
                      <p className="faq__answer text-body">{f.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tips.length > 0 && (
          <>
            <div className="section-header" style={{ marginTop: 'var(--space-18)', marginBottom: 'var(--space-6)' }}>
              <h3 className="text-display-md" style={{ margin: 0 }}>Health tips I share most often</h3>
            </div>
            <div className="tips">
              {tips.map((t, i) => (
                <article key={i} className="tip-card">
                  <span className="tip-card__tag">{t.tag}</span>
                  <h4 className="tip-card__title">{t.title}</h4>
                  <p className="tip-card__body">{t.body}</p>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
