import useAuth from './hooks/useAuth';
import AuthPage from './components/AuthPage';
import TrackFlow from './TrackFlow';

function App() {
  const { user, loading, logout } = useAuth();

  // Wait for Firebase to check auth state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#050505',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Share Tech Mono', monospace",
        color: '#ff1744',
        letterSpacing: '4px',
        fontSize: '0.8rem',
      }}>
        INITIALIZING...
      </div>
    );
  }

  // Not logged in → show auth page
  if (!user) return <AuthPage />;

  // Logged in → show main app + logout button
  return (
    <>
      <div style={{
        position: 'fixed',
        top: '12px',
        right: '16px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <span style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: '0.65rem',
          color: '#4a5568',
          letterSpacing: '1px',
          maxWidth: '180px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {user.email || user.phoneNumber}
        </span>
        <button
          onClick={logout}
          style={{
            background: 'transparent',
            border: '1px solid #222228',
            color: '#718096',
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: '0.65rem',
            padding: '5px 12px',
            letterSpacing: '2px',
            cursor: 'pointer',
            textTransform: 'uppercase',
            borderRadius: '2px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.target.style.borderColor = '#ff1744'; e.target.style.color = '#ff1744'; }}
          onMouseLeave={e => { e.target.style.borderColor = '#222228'; e.target.style.color = '#718096'; }}
        >
          LOGOUT
        </button>
      </div>
      <TrackFlow />
    </>
  );
}

export default App;
