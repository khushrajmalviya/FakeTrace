import { getVerdictColor, getSpreadColor, getProgressColor } from '../constants/themeConfig';

/**
 * VerdictSection – displays the verdict, badges, and credibility progress bar.
 */
export default function VerdictSection({ result, animatedScore }) {
  const verdictColor = getVerdictColor(result.verdict);
  const spreadColor = getSpreadColor(result.spreadRisk);
  const progressColor = getProgressColor(result.credibilityScore);

  return (
    <section className="tf-verdict">
      <h2
        className="tf-verdict-label"
        style={{
          color: verdictColor,
          textShadow: `0 0 30px ${verdictColor}44, 0 0 60px ${verdictColor}22`,
        }}
      >
        {result.verdict}
      </h2>

      <div className="tf-verdict-meta">
        <span
          className="tf-badge"
          style={{
            color: spreadColor,
            border: `1px solid ${spreadColor}44`,
            background: `${spreadColor}11`,
          }}
        >
          SPREAD: {result.spreadRisk}
        </span>
        <span
          className="tf-badge"
          style={{ color: 'var(--tf-text-dim)', border: '1px solid var(--tf-border)', background: 'var(--tf-bg-card)' }}
        >
          {result.category}
        </span>
      </div>

      {/* Credibility Score Bar */}
      <div className="tf-progress">
        <div className="tf-progress-label">
          <span>CREDIBILITY SCORE</span>
          <span style={{ color: progressColor }}>{animatedScore}%</span>
        </div>
        <div className="tf-progress-track">
          <div
            className="tf-progress-fill"
            style={{
              width: `${animatedScore}%`,
              background: `linear-gradient(90deg, ${progressColor}cc, ${progressColor})`,
              boxShadow: `0 0 12px ${progressColor}44`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
