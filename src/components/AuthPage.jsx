import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import '../styles/TrackFlow.css';

export default function AuthPage() {
  const { signIn, signUp, sendOTP, error } = useAuth();

  const [mode, setMode]               = useState('login'); // 'login' | 'signup' | 'phone'
  const [email, setEmail]             = useState('');
  const [password, setPassword]       = useState('');
  const [phone, setPhone]             = useState('');
  const [otp, setOtp]                 = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [otpSent, setOtpSent]         = useState(false);
  const [localError, setLocalError]   = useState('');

  // ── Handlers ──
  const handleEmailSubmit = () => {
    setLocalError('');
    if (!email.trim() || !password.trim()) {
      setLocalError('Please fill in all fields.');
      return;
    }
    if (mode === 'login') signIn(email, password);
    else signUp(email, password);
  };

  const handleSendOTP = async () => {
    setLocalError('');
    if (!phone.trim()) { setLocalError('Please enter a phone number.'); return; }
    const result = await sendOTP(phone);
    if (result) { setConfirmation(result); setOtpSent(true); }
  };

  const handleVerifyOTP = async () => {
    setLocalError('');
    if (!otp.trim()) { setLocalError('Please enter the OTP.'); return; }
    try {
      await confirmation.confirm(otp);
    } catch {
      setLocalError('Invalid OTP. Please try again.');
    }
  };

  const displayError = localError || error;

  return (
    <div className="tf-app tf-app--dark" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

      {/* CRT overlays — same as main app */}
      <div className="tf-scan-lines" />
      <div className="tf-scan-line-moving" />
      <div className="tf-scan-line-moving" style={{ animationDelay: '3s' }} />

      {/* invisible recaptcha anchor */}
      <div id="recaptcha-container" />

      <div style={{ width: '100%', maxWidth: '420px', padding: '40px 24px', position: 'relative', zIndex: 1 }}>

        {/* ── Header ── */}
        <header className="tf-header" style={{ marginBottom: '10px' }}>
          <h1 className="tf-title">TRACK FLOW</h1>
          <p className="tf-subtitle">fake news tracing &amp; analysis system</p>
        </header>
        <div className="tf-divider" />

        {/* ── Mode Tabs ── */}
        <div style={{ display: 'flex', gap: '8px', margin: '28px 0 24px' }}>
          {[
            { key: 'login',  label: '▶ LOGIN'   },
            { key: 'signup', label: '+ SIGN UP'  },
            
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`tf-demo-btn${mode === key ? ' tf-demo-btn--active' : ''}`}
              style={{ flex: 1, marginTop: 0 }}
              onClick={() => { setMode(key); setLocalError(''); setOtpSent(false); setConfirmation(null); }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── Email / Password ── */}
        {(mode === 'login' || mode === 'signup') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

            <div>
              <label className="tf-label">▶ email</label>
              <input
                className="tf-textarea"
                style={{ minHeight: 'unset', padding: '12px 16px' }}
                type="email"
                placeholder="> enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleEmailSubmit()}
              />
            </div>

            <div>
              <label className="tf-label">▶ password</label>
              <input
                className="tf-textarea"
                style={{ minHeight: 'unset', padding: '12px 16px' }}
                type="password"
                placeholder="> enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleEmailSubmit()}
              />
            </div>

            <button
              className="tf-analyze-btn"
              style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}
              onClick={handleEmailSubmit}
            >
              {'>'} {mode === 'login' ? 'LOGIN' : 'CREATE ACCOUNT'}
            </button>

            {mode === 'login' && (
              <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--tf-text-faint)', letterSpacing: '1px' }}>
                No account?{' '}
                <span
                  style={{ color: 'var(--tf-accent)', cursor: 'pointer' }}
                  onClick={() => setMode('signup')}
                >
                  SIGN UP
                </span>
              </p>
            )}
            {mode === 'signup' && (
              <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--tf-text-faint)', letterSpacing: '1px' }}>
                Already have an account?{' '}
                <span
                  style={{ color: 'var(--tf-accent)', cursor: 'pointer' }}
                  onClick={() => setMode('login')}
                >
                  LOGIN
                </span>
              </p>
            )}
          </div>
        )}

        {/* ── Phone OTP ── */}
        {mode === 'phone' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

            <div>
              <label className="tf-label">▶ phone number</label>
              <input
                className="tf-textarea"
                style={{ minHeight: 'unset', padding: '12px 16px' }}
                type="tel"
                placeholder="> +91XXXXXXXXXX"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                disabled={otpSent}
              />
            </div>

            {!otpSent ? (
              <button
                className="tf-analyze-btn"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleSendOTP}
              >
                {'>'} SEND OTP
              </button>
            ) : (
              <>
                <p style={{ fontSize: '0.72rem', color: 'var(--tf-green)', letterSpacing: '2px' }}>
                  ✓ OTP SENT TO {phone}
                </p>
                <div>
                  <label className="tf-label">▶ enter otp</label>
                  <input
                    className="tf-textarea"
                    style={{ minHeight: 'unset', padding: '12px 16px', letterSpacing: '6px', fontSize: '1.1rem' }}
                    type="text"
                    placeholder="> ______"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleVerifyOTP()}
                    maxLength={6}
                  />
                </div>
                <button
                  className="tf-analyze-btn"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={handleVerifyOTP}
                >
                  {'>'} VERIFY OTP
                </button>
                <p
                  style={{ fontSize: '0.7rem', color: 'var(--tf-text-faint)', cursor: 'pointer', letterSpacing: '1px', textAlign: 'center' }}
                  onClick={() => { setOtpSent(false); setOtp(''); setConfirmation(null); }}
                >
                  ↩ CHANGE NUMBER
                </p>
              </>
            )}
          </div>
        )}

        {/* ── Error ── */}
        {displayError && (
          <div className="tf-error-card" style={{ marginTop: '16px', padding: '12px 16px' }}>
            <p className="tf-error-message">✖ {displayError}</p>
          </div>
        )}

        {/* ── Footer ── */}
        <p className="tf-footer" style={{ marginTop: '32px', paddingBottom: 0 }}>
          TRUTH SCAN v1.0 — POWERED BY GEMINI AI
        </p>

      </div>
    </div>
  );
}
