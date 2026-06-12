// ─── Demo Mode Mock Responses ────────────────────────────

const DEMO_RESPONSES = {
  fake: {
    verdict: 'FAKE',
    credibilityScore: 8,
    summary: 'This claim contains multiple hallmarks of disinformation. No credible scientific evidence supports the assertions made.',
    redFlags: [
      'No credible scientific sources cited',
      'Uses sensationalist "BREAKING" language',
      'Claims contradict established scientific consensus',
      'No named researchers or institutions referenced',
      'Designed to exploit pre-existing fears and biases'
    ],
    indicators: [],
    category: 'Science',
    spreadRisk: 'HIGH',
    recommendation: 'Do not share this article. Check reputable scientific sources for verified information.'
  },
  real: {
    verdict: 'REAL',
    credibilityScore: 87,
    summary: 'This report is consistent with verified scientific findings and has been corroborated by multiple credible sources.',
    redFlags: ['Minor: headline could be more specific about scope'],
    indicators: [
      'Attributed to a recognized government agency (NASA)',
      'Consistent with peer-reviewed research',
      'Uses precise, measured language without sensationalism',
      'Findings independently verified by multiple teams',
      'Specific geographic and scientific details provided'
    ],
    category: 'Science',
    spreadRisk: 'LOW',
    recommendation: 'This appears to be a credible report. Share with confidence, but link to the original source.'
  },
  misleading: {
    verdict: 'MISLEADING',
    credibilityScore: 22,
    summary: 'While the article references a real study, it grossly misrepresents the findings and omits critical context.',
    redFlags: [
      'Headline contradicts actual study findings',
      'Promotes a dangerous health practice',
      'Exploits low media literacy to drive viral sharing',
      'No direct quotes from researchers',
      'Lacks disclaimer about health dangers'
    ],
    indicators: ['References an actual study (though misrepresented)'],
    category: 'Health',
    spreadRisk: 'HIGH',
    recommendation: 'This article is dangerously misleading. Consult healthcare professionals for medical advice.'
  },
  unverified: {
    verdict: 'UNVERIFIED',
    credibilityScore: 45,
    summary: 'The claims cannot be independently verified at this time. More investigation is needed.',
    redFlags: [
      'Claims cannot be cross-referenced with known sources',
      'Original source is unclear or unnamed',
      'Timeline of events is vague'
    ],
    indicators: [
      'Language is relatively measured and non-sensational',
      'Does not contain obvious logical fallacies'
    ],
    category: 'Politics',
    spreadRisk: 'MEDIUM',
    recommendation: 'Wait for additional verification before sharing.'
  }
};

export function getDemoResponse(text) {
  const lower = text.toLowerCase();
  if (lower.includes('5g') || lower.includes('mind-control') || lower.includes('secret government') || lower.includes('conspiracy') || lower.includes('chemtrail'))
    return DEMO_RESPONSES.fake;
  if (lower.includes('nasa') || lower.includes('peer-reviewed') || lower.includes('university') || lower.includes('confirms discovery'))
    return DEMO_RESPONSES.real;
  if (lower.includes('bleach') || lower.includes('cure') || lower.includes('without reading') || lower.includes('miracle'))
    return DEMO_RESPONSES.misleading;
  const hash = text.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return hash % 2 === 0 ? DEMO_RESPONSES.unverified : DEMO_RESPONSES.fake;
}

export default DEMO_RESPONSES;
