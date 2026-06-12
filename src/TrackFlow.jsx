import { useState, useEffect, useRef } from 'react';

// ─── Styles ──────────────────────────────────────────────
import './styles/TrackFlow.css';

// ─── Constants ───────────────────────────────────────────
import { SAMPLE_HEADLINES } from './constants/themeConfig';

// ─── Hooks ───────────────────────────────────────────────
import useAnalyzer from './hooks/useAnalyzer';
import useTrace from './hooks/useTrace';

// ─── Components ──────────────────────────────────────────
import LoadingSpinner from './components/LoadingSpinner';
import ErrorCard from './components/ErrorCard';
import VerdictSection from './components/VerdictSection';
import AnalysisCards from './components/AnalysisCards';
import ScanHistory from './components/ScanHistory';
import FactCheckRecords from './components/FactCheckRecords';
import NewsTrace from './components/NewsTrace';
import TraceLoading from './components/TraceLoading';

// ─── Component ───────────────────────────────────────────
export default function TrackFlow() {
  const [inputText, setInputText] = useState('');
  const [demoMode, setDemoMode] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('tf-theme') || 'dark');
  const [animatedScore, setAnimatedScore] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(false);

  const textareaRef = useRef(null);
  const resultRef = useRef(null);

  const { loading, result, error, history, modelStatus, analyze } = useAnalyzer();
  const { traceLoading, factChecks, newsResults, traceError, hasTraced, performTrace, resetTrace } = useTrace();

  // ── Sync theme with body class ──
  useEffect(() => {
    localStorage.setItem('tf-theme', theme);
    if (theme === 'light') {
      document.body.classList.add('tf-app--light');
    } else {
      document.body.classList.remove('tf-app--light');
    }
  }, [theme]);

  // ── Keyboard shortcut (Ctrl+Enter) ──
  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        if (inputText.trim() && !loading) analyze(inputText, demoMode);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [inputText, loading, demoMode, analyze]);

  // ── Animate credibility score & perform trace ──
  useEffect(() => {
    if (result) {
      performTrace(inputText, demoMode);
      setAnimatedScore(0);
      const target = result.credibilityScore;
      const duration = 1200;
      const start = performance.now();
      const animate = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setAnimatedScore(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      setTimeout(() => setCardsVisible(true), 300);
    } else {
      setCardsVisible(false);
      resetTrace();
    }
  }, [result]);

  // ── Scroll to result ──
  useEffect(() => {
    if ((result || error) && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result, error]);

  // ── Handlers ──
  const handleAnalyze = () => {
    if (inputText.trim() && !loading) analyze(inputText, demoMode);
  };

  // ─── Render ────────────────────────────────────────────
  return (
    <div className={`tf-app tf-app--${theme}`}>
      {/* Scan line overlays */}
      <div className="tf-scan-lines" />
      <div className="tf-scan-line-moving" />
      <div className="tf-scan-line-moving" style={{ animationDelay: '3s' }} />

      <div className="tf-container">
        {/* ─── Header ─── */}
        <header className="tf-header">
          <h1 className="tf-title">TRACK FLOW</h1>
          <p className="tf-subtitle">fake news tracing &amp; analysis system</p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '14px', flexWrap: 'wrap' }}>
            {/* Demo Mode Toggle */}
            <button
              onClick={() => setDemoMode((d) => !d)}
              className={`tf-demo-btn${demoMode ? ' tf-demo-btn--active' : ''}`}
              style={{ marginTop: 0 }}
            >
              {demoMode ? '◉ DEMO MODE ON' : '○ DEMO MODE OFF'}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="tf-demo-btn"
              style={{ marginTop: 0 }}
            >
              {theme === 'dark' ? '☀ LIGHT MODE' : '🌙 DARK MODE'}
            </button>
          </div>
          {demoMode && (
            <p className="tf-demo-hint">
              Using simulated AI responses — no API calls
            </p>
          )}
        </header>
        <div className="tf-divider" />

        {/* ─── Input Section ─── */}
        <section className="tf-input-section">
          <label className="tf-label">▶ paste news headline or article</label>
          <textarea
            ref={textareaRef}
            className="tf-textarea"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={'> Enter news text to analyze...\n> Paste headlines, article excerpts, or social media claims'}
          />

          <div className="tf-btn-row">
            <button
              className="tf-analyze-btn"
              onClick={handleAnalyze}
              disabled={!inputText.trim() || loading}
            >
              {'>'} ANALYZE
              <span className="tf-shortcut-hint">[Ctrl+Enter]</span>
            </button>
          </div>

          <div className="tf-sample-row">
            <span className="tf-sample-label">SAMPLES:</span>
            {SAMPLE_HEADLINES.map((headline, i) => (
              <button
                key={i}
                className="tf-sample-btn"
                onClick={() => setInputText(headline)}
                title={headline}
              >
                #{i + 1} {headline.slice(0, 40)}...
              </button>
            ))}
          </div>
        </section>

        {/* ─── Results Area ─── */}
        <div ref={resultRef}>
          {loading && (
            <LoadingSpinner demoMode={demoMode} modelStatus={modelStatus} />
          )}

          {error && !loading && <ErrorCard message={error} />}

          {result && !loading && (
            <>
              <VerdictSection result={result} animatedScore={animatedScore} />
              <AnalysisCards result={result} cardsVisible={cardsVisible} />
              
              {/* TRACE SECTION */}
              {traceLoading && <TraceLoading />}
              {traceError && !traceLoading && (
                <ErrorCard message={traceError} />
              )}
              {hasTraced && !traceLoading && !traceError && (
                <>
                  <FactCheckRecords records={factChecks} />
                  <NewsTrace articles={newsResults} />
                </>
              )}
            </>
          )}
        </div>

        {/* ─── Scan History ─── */}
        <ScanHistory history={history} onSelect={setInputText} />

        {/* ─── Footer ─── */}
        <footer className="tf-footer">
          TRUTH SCAN v1.0 — POWERED BY GEMINI AI
        </footer>
      </div>
    </div>
  );
}
