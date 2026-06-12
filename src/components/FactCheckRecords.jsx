export default function FactCheckRecords({ records }) {
  if (!records || records.length === 0) {
    return (
      <section className="tf-trace-section">
        <h3 className="tf-trace-title" style={{ color: 'var(--tf-amber)' }}>
          FACT CHECK RECORDS
        </h3>
        <p className="tf-no-records">NO RECORDS FOUND IN DATABASE</p>
      </section>
    );
  }

  return (
    <section className="tf-trace-section">
      <h3 className="tf-trace-title" style={{ color: 'var(--tf-amber)' }}>
        FACT CHECK RECORDS
      </h3>
      <div className="tf-cards-grid">
        {records.map((record, i) => (
          <div 
            key={i} 
            className="tf-card tf-card--visible tf-card--full" 
            style={{ 
              transitionDelay: `${0.1 * i}s`, 
              borderColor: 'rgba(255, 179, 0, 0.3)',
              background: 'linear-gradient(180deg, rgba(255, 179, 0, 0.05) 0%, transparent 100%)'
            }}
          >
            <h4 className="tf-card-title" style={{ color: 'var(--tf-amber)' }}>
              {record.factChecker}
            </h4>
            <div style={{ marginBottom: '10px' }}>
              <span className="tf-badge" style={{ color: '#fff', background: 'var(--tf-amber)', border: 'none' }}>
                {record.rating}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--tf-text-dim)', marginLeft: '10px' }}>
                {record.date}
              </span>
            </div>
            <p className="tf-card-text" style={{ marginBottom: '10px', color: 'var(--tf-text)' }}>
              "{record.claim}"
            </p>
            <a 
              href={record.link} 
              target="_blank" 
              rel="noreferrer"
              style={{
                fontSize: '0.75rem',
                color: 'var(--tf-amber)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              [ View Full Report ↗ ]
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
