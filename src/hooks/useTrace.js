import { useState, useCallback } from 'react';
import { getFactCheckApiUrl, getNewsApiUrl, GOOGLE_FACT_CHECK_API_KEY, NEWS_API_KEY } from '../constants/apiConfig';

const MOCK_FACT_CHECKS = [
  {
    claim: "Scientists discover that 5G towers are actually mind-control devices",
    factChecker: "Snopes",
    rating: "False",
    link: "https://www.snopes.com/fact-check/5g-mind-control/",
    date: "2020-04-12"
  },
  {
    claim: "5G technology is causing global health issues",
    factChecker: "AFP Fact Check",
    rating: "Mostly False",
    link: "https://factcheck.afp.com/5g-health-issues",
    date: "2021-02-05"
  }
];

const MOCK_NEWS = [
  {
    title: "Understanding the Science Behind 5G Technology",
    source: "Wired",
    date: "2022-11-14T08:00:00Z",
    url: "https://www.wired.com/5g-science"
  },
  {
    title: "How Misinformation Spreads Online: A Case Study",
    source: "The Verge",
    date: "2022-10-21T14:30:00Z",
    url: "https://www.theverge.com/misinformation"
  }
];

export default function useTrace() {
  const [traceLoading, setTraceLoading] = useState(false);
  const [factChecks, setFactChecks] = useState([]);
  const [newsResults, setNewsResults] = useState([]);
  const [traceError, setTraceError] = useState(null);
  const [hasTraced, setHasTraced] = useState(false);

  const performTrace = useCallback(async (query, demoMode) => {
    if (!query.trim()) return;
    setTraceLoading(true);
    setTraceError(null);
    setFactChecks([]);
    setNewsResults([]);
    setHasTraced(false);

    if (demoMode) {
      await new Promise(r => setTimeout(r, 2000));
      setFactChecks(MOCK_FACT_CHECKS);
      setNewsResults(MOCK_NEWS);
      setTraceLoading(false);
      setHasTraced(true);
      return;
    }

    if (!GOOGLE_FACT_CHECK_API_KEY || GOOGLE_FACT_CHECK_API_KEY === 'YOUR_GOOGLE_API_KEY' || 
        !NEWS_API_KEY || NEWS_API_KEY === 'YOUR_NEWSAPI_KEY') {
      setTraceError("TRACE UNAVAILABLE — CHECK API KEYS");
      setTraceLoading(false);
      setHasTraced(true);
      return;
    }

    try {
      const [factCheckRes, newsRes] = await Promise.allSettled([
        fetch(getFactCheckApiUrl(query)),
        fetch(getNewsApiUrl(query))
      ]);

      if (factCheckRes.status === 'fulfilled' && factCheckRes.value.ok) {
        const data = await factCheckRes.value.json();
        const claims = data.claims || [];
        setFactChecks(claims.slice(0, 3).map(c => ({
          claim: c.text,
          factChecker: c.claimReview?.[0]?.publisher?.name || 'Unknown',
          rating: c.claimReview?.[0]?.textualRating || 'Unrated',
          link: c.claimReview?.[0]?.url || '#',
          date: c.claimReview?.[0]?.reviewDate ? c.claimReview[0].reviewDate.split('T')[0] : 'Unknown'
        })));
      } else {
        console.error("Fact check API failed", factCheckRes);
      }

      if (newsRes.status === 'fulfilled' && newsRes.value.ok) {
        const data = await newsRes.value.json();
        const articles = data.articles || [];
        setNewsResults(articles.map(a => ({
          title: a.title,
          source: a.source?.name || 'Unknown',
          date: a.publishedAt,
          url: a.url
        })));
      } else {
        console.error("News API failed", newsRes);
      }

    } catch (err) {
      console.error("Trace error:", err);
      setTraceError("TRACE UNAVAILABLE — FETCH FAILED");
    } finally {
      setTraceLoading(false);
      setHasTraced(true);
    }
  }, []);

  const resetTrace = useCallback(() => {
    setFactChecks([]);
    setNewsResults([]);
    setTraceError(null);
    setHasTraced(false);
  }, []);

  return { traceLoading, factChecks, newsResults, traceError, hasTraced, performTrace, resetTrace };
}
