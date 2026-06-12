/**
 * ErrorCard – displays analysis errors.
 */
export default function ErrorCard({ message }) {
  return (
    <div className="tf-error-card">
      <h3 className="tf-error-title">✖ ANALYSIS ERROR</h3>
      <p className="tf-error-message">{message}</p>
    </div>
  );
}
