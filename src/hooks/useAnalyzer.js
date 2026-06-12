import { useState, useCallback } from 'react';
import { FALLBACK_MODELS, getApiUrl, SYSTEM_PROMPT } from '../constants/apiConfig';
import { getDemoResponse } from '../constants/demoData';

/**
 * Custom hook encapsulating the core analysis logic (API calls + demo mode).
 */
export default function useAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [modelStatus, setModelStatus] = useState({ current: '', log: [], successModel: '' });

  const addToHistory = (text, verdict) => {
    setHistory((prev) => {
      const entry = { text, verdict, timestamp: Date.now() };
      const updated = [entry, ...prev.filter((h) => h.text !== text)];
      return updated.slice(0, 5);
    });
  };

  const analyze = useCallback(async (inputText, demoMode) => {
    if (!inputText.trim() || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);

    // ── Demo Mode ──
    if (demoMode) {
      await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));
      const parsed = getDemoResponse(inputText.trim());
      setResult(parsed);
      addToHistory(inputText.trim(), parsed.verdict);
      setLoading(false);
      return;
    }

    // ── Live API Mode ──
    const log = [];

    for (let i = 0; i < FALLBACK_MODELS.length; i++) {
      const model = FALLBACK_MODELS[i];
      setModelStatus({ current: model.name, log: [...log], successModel: '' });

      try {
        const response = await fetch(getApiUrl(model.id), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ parts: [{ text: `Analyze this news text:\n\n"${inputText.trim()}"` }] }],
            generationConfig: { temperature: 0.2, maxOutputTokens: 1024 },
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          const errMsg = errData?.error?.message || `HTTP ${response.status}`;
          const isQuota = response.status === 429 || errMsg.toLowerCase().includes('quota');
          const isOverloaded = response.status === 503 || response.status === 502;
          const shouldFallback = isQuota || isOverloaded;

          if (shouldFallback && i < FALLBACK_MODELS.length - 1) {
            log.push({ model: model.name, status: isQuota ? 'QUOTA_EXCEEDED' : 'UNAVAILABLE' });
            setModelStatus({ current: model.name, log: [...log], successModel: '' });
            await new Promise((r) => setTimeout(r, 800));
            continue;
          }
          log.push({ model: model.name, status: 'FAILED' });
          throw new Error(
            shouldFallback
              ? 'ALL MODELS EXHAUSTED — All available Gemini models are currently unavailable. Enable DEMO MODE to test with simulated responses, or try again later.'
              : `${model.name}: ${errMsg}`
          );
        }

        const data = await response.json();
        let rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        rawText = rawText.replace(/```json\s*/gi, '').replace(/```\s*/gi, '').trim();

        let parsed;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          log.push({ model: model.name, status: 'PARSE_ERROR' });
          if (i < FALLBACK_MODELS.length - 1) continue;
          throw new Error('Failed to parse AI response as JSON. Raw: ' + rawText.slice(0, 200));
        }

        if (!parsed.verdict || parsed.credibilityScore === undefined) {
          log.push({ model: model.name, status: 'INVALID_RESPONSE' });
          if (i < FALLBACK_MODELS.length - 1) continue;
          throw new Error('AI response missing required fields.');
        }

        // Success
        log.push({ model: model.name, status: 'SUCCESS' });
        setModelStatus({ current: model.name, log: [...log], successModel: model.name });
        setError(null);
        setResult(parsed);
        addToHistory(inputText.trim(), parsed.verdict);
        break;
      } catch (err) {
        if (i === FALLBACK_MODELS.length - 1) {
          setError(err.message || 'An unexpected error occurred.');
        }
        if (err.message?.includes('ALL MODELS')) {
          setError(err.message);
          break;
        }
      }
    }

    setLoading(false);
  }, [loading]);

  return { loading, result, error, history, modelStatus, analyze, setInputText: null };
}
