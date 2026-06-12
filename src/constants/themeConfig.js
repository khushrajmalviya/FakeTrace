// ─── Theme Configuration ─────────────────────────────────

export const VERDICT_COLORS = {
  FAKE: '#ff1744',
  REAL: '#00e676',
  MISLEADING: '#ffab00',
  UNVERIFIED: '#448aff',
};

export const SPREAD_COLORS = {
  LOW: '#00e676',
  MEDIUM: '#ffab00',
  HIGH: '#ff1744',
};

export const SAMPLE_HEADLINES = [
  "BREAKING: Scientists discover that 5G towers are actually mind-control devices planted by secret government agencies worldwide",
  "NASA confirms discovery of water ice deposits in permanently shadowed craters near the Moon's south pole",
  "New study claims drinking bleach cures all known diseases — thousands share article without reading"
];

export const getVerdictColor = (v) => VERDICT_COLORS[v] || '#888';
export const getSpreadColor = (s) => SPREAD_COLORS[s] || '#888';

export const getProgressColor = (score) => {
  if (score >= 70) return '#00e676';
  if (score >= 40) return '#ffab00';
  return '#ff1744';
};
