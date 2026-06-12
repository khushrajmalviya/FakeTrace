import { getVerdictColor } from '../constants/themeConfig';

/**
 * ScanHistory – displays past analysis results.
 */
export default function ScanHistory({ history, onSelect }) {
  if (history.length === 0) return null;

  return (
    <section className="tf-history">
      <h3 className="tf-history-title">▸ Scan History</h3>
      {history.map((item) => (
        <div
          key={item.timestamp}
          className="tf-history-item"
          onClick={() => onSelect(item.text)}
        >
          <div
            className="tf-history-dot"
            style={{
              background: getVerdictColor(item.verdict),
              boxShadow: `0 0 8px ${getVerdictColor(item.verdict)}66`,
            }}
          />
          <span className="tf-history-text">{item.text}</span>
          <span
            className="tf-history-verdict"
            style={{ color: getVerdictColor(item.verdict) }}
          >
            {item.verdict}
          </span>
        </div>
      ))}
    </section>
  );
}
