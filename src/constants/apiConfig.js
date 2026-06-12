// ─── API Configuration ───────────────────────────────────

// export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const FALLBACK_MODELS = [
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
  { id: 'gemini-2.0-flash-lite', name: 'Gemini 2.0 Flash-Lite' },
  { id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash-Lite' },
];

export const getApiUrl = (modelId) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${GEMINI_API_KEY}`;

export const GOOGLE_FACT_CHECK_API_KEY = import.meta.env.VITE_GOOGLE_FACT_CHECK_API_KEY;
export const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

export const getFactCheckApiUrl = (query) =>
  `https://factchecktools.googleapis.com/v1alpha1/claims:search?query=${encodeURIComponent(query)}&key=${GOOGLE_FACT_CHECK_API_KEY}`;

export const getNewsApiUrl = (query) => {
  const words = query.trim().split(/\s+/).slice(0, 6).join(' ');
  return `https://newsapi.org/v2/everything?q=${encodeURIComponent(words)}&sortBy=publishedAt&pageSize=5&apiKey=${NEWS_API_KEY}`;
};

export const SYSTEM_PROMPT = `You are a professional fact-checker. Analyze the news text and return ONLY a valid JSON object with these fields:
- verdict: one of "FAKE", "REAL", "MISLEADING", or "UNVERIFIED"
- credibilityScore: integer from 0 to 100
- summary: 2-3 sentences summarizing the analysis
- redFlags: array of strings listing red flags found
- indicators: array of strings listing positive credibility signals
- category: one of "Health", "Politics", "Science", "Technology", "Entertainment", "Economy", "Environment", "Social Media", "Other"
- spreadRisk: one of "LOW", "MEDIUM", "HIGH"
- recommendation: one sentence recommendation for the reader

Return ONLY the JSON object, no markdown, no code fences, no extra text.`;
