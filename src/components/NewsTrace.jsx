export default function NewsTrace({ articles }) {
  if (!articles || articles.length === 0) {
    return (
      <section className="tf-trace-section">
        <h3 className="tf-trace-title" style={{ color: 'var(--tf-cyan)' }}>
          NEWS TRACE — SOURCE TIMELINE
        </h3>
        <p className="tf-no-records">NO RECORDS FOUND IN DATABASE</p>
      </section>
    );
  }

  return (
    <section className="tf-trace-section">
      <h3 className="tf-trace-title" style={{ color: 'var(--tf-cyan)' }}>
        NEWS TRACE — SOURCE TIMELINE
      </h3>
      <div className="tf-timeline">
        {articles.map((article, i) => {
          const dateStr = new Date(article.date).toLocaleString();
          return (
            <div 
              key={i} 
              className="tf-timeline-item tf-card--visible"
              style={{ transitionDelay: `${0.1 * i}s` }}
            >
              <div className="tf-timeline-marker"></div>
              <div className="tf-timeline-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                  <span className="tf-badge" style={{ color: 'var(--tf-cyan)', border: '1px solid var(--tf-cyan)' }}>
                    {article.source}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--tf-text-dim)' }}>
                    {dateStr}
                  </span>
                </div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--tf-text)', margin: '0 0 8px', lineHeight: 1.4 }}>
                  {article.title}
                </h4>
                <a 
                  href={article.url} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--tf-cyan)',
                    textDecoration: 'none',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}
                >
                  [ Read Article ↗ ]
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
