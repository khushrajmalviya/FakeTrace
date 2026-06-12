export default function TraceLoading() {
  return (
    <div className="tf-loading" style={{ padding: '30px 20px', borderTop: '1px solid var(--tf-border)', marginTop: '30px' }}>
      <div className="tf-spinner" style={{ width: '30px', height: '30px', borderWidth: '2px', borderTopColor: 'var(--tf-cyan)' }} />
      <p className="tf-pulse tf-loading-text" style={{ color: 'var(--tf-cyan)', fontSize: '0.7rem' }}>
        tracing sources & fact checks...
      </p>
    </div>
  );
}
