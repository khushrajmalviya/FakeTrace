/**
 * AnalysisCards – grid of result cards (summary, red flags, indicators, recommendation).
 */
export default function AnalysisCards({ result, cardsVisible }) {
  const cardClass = (delay, full = false) =>
    `tf-card${cardsVisible ? ' tf-card--visible' : ''}${full ? ' tf-card--full' : ''}`;

  return (
    <div className="tf-cards-grid">
      {/* Summary */}
      <div className={cardClass('0.1s', true)} style={{ transitionDelay: '0.1s' }}>
        <h4 className="tf-card-title" style={{ color: 'var(--tf-text)' }}>▸ Summary</h4>
        <p className="tf-card-text">{result.summary}</p>
      </div>

      {/* Red Flags */}
      <div className={cardClass('0.25s')} style={{ transitionDelay: '0.25s' }}>
        <h4 className="tf-card-title" style={{ color: 'var(--tf-accent)' }}>⚑ Red Flags</h4>
        {result.redFlags && result.redFlags.length > 0 ? (
          <ol className="tf-card-list">
            {result.redFlags.map((flag, i) => (
              <li key={i} className="tf-card-list-item" style={{ color: 'var(--tf-accent)' }}>
                <span className="tf-card-list-index" style={{ color: 'var(--tf-accent)' }}>
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{flag}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="tf-card-text" style={{ color: 'var(--tf-text-faint)' }}>No red flags detected.</p>
        )}
      </div>

      {/* Credibility Indicators */}
      <div className={cardClass('0.4s')} style={{ transitionDelay: '0.4s' }}>
        <h4 className="tf-card-title" style={{ color: 'var(--tf-green)' }}>✓ Credibility Indicators</h4>
        {result.indicators && result.indicators.length > 0 ? (
          <ol className="tf-card-list">
            {result.indicators.map((ind, i) => (
              <li key={i} className="tf-card-list-item" style={{ color: 'var(--tf-green)' }}>
                <span className="tf-card-list-index" style={{ color: 'var(--tf-green)' }}>
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{ind}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="tf-card-text" style={{ color: 'var(--tf-text-faint)' }}>No positive indicators found.</p>
        )}
      </div>

      {/* Recommendation */}
      <div
        className={cardClass('0.55s', true)}
        style={{ transitionDelay: '0.55s', borderColor: 'var(--tf-blue)' }}
      >
        <h4 className="tf-card-title" style={{ color: 'var(--tf-blue)' }}>◈ Recommendation</h4>
        <p className="tf-card-text" style={{ color: 'var(--tf-text-muted)' }}>{result.recommendation}</p>
      </div>
    </div>
  );
}
