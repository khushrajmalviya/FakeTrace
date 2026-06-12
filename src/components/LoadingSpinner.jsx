/**
 * LoadingSpinner – shown while analysis is in progress.
 */
export default function LoadingSpinner({ demoMode, modelStatus }) {
  return (
    <div className="tf-loading">
      <div className="tf-spinner" />
      <p className="tf-pulse tf-loading-text">
        cross-referencing databases...
      </p>

      {!demoMode && modelStatus.current && (
        <div className="tf-model-log">
          {modelStatus.log.map((entry, i) => (
            <div key={i} className="tf-model-log-entry">
              <span style={{ color: entry.status === 'SUCCESS' ? '#00e676' : '#ff1744' }}>
                {entry.status === 'SUCCESS' ? '✓' : '✗'}
              </span>
              <span className="tf-model-log-entry__name">{entry.model}</span>
              <span style={{
                color: entry.status === 'QUOTA_EXCEEDED' ? '#ffab00'
                  : entry.status === 'UNAVAILABLE' ? '#ff6d00'
                  : entry.status === 'SUCCESS' ? '#00e676' : '#ff1744',
                letterSpacing: '1px',
              }}>
                {entry.status === 'QUOTA_EXCEEDED' ? 'QUOTA EXCEEDED — SWITCHING...'
                  : entry.status === 'UNAVAILABLE' ? 'UNAVAILABLE — SWITCHING...'
                  : entry.status === 'SUCCESS' ? 'CONNECTED'
                  : entry.status}
              </span>
            </div>
          ))}
          <div className="tf-model-log-entry">
            <span className="tf-pulse" style={{ color: '#ffab00' }}>▸</span>
            <span style={{ color: 'var(--tf-text-muted)' }}>{modelStatus.current}</span>
            <span className="tf-pulse" style={{ color: '#ffab00', letterSpacing: '1px' }}>
              CONNECTING...
            </span>
          </div>
        </div>
      )}

      {demoMode && (
        <p className="tf-demo-loading-hint tf-pulse">
          simulating AI analysis
        </p>
      )}
    </div>
  );
}
