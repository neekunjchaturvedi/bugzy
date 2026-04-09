import { useSSE } from "./hooks/useSSE";
import { ReviewCard } from "./components/ReviewCard";
import "./App.css";

// Icons for stat cards
const LayersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const LoaderIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="6" />
    <line x1="12" y1="18" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="6" y2="12" />
    <line x1="18" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" />
    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const GitPullRequestIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="18" r="3" />
    <circle cx="6" cy="6" r="3" />
    <path d="M13 6h3a2 2 0 0 1 2 2v7" />
    <line x1="6" y1="9" x2="6" y2="21" />
  </svg>
);

const InboxIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

function App() {
  const { reviews, connected } = useSSE();

  const runningCount = reviews.filter((r) => r.status === "running").length;
  const completedCount = reviews.filter((r) => r.status === "completed").length;
  const failedCount = reviews.filter((r) => r.status === "failed").length;

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">
            <span className="logo-icon">
              <GitPullRequestIcon />
            </span>
            PR Review
          </h1>
          <div className="connection-status">
            <span className={`status-dot ${connected ? "connected" : "disconnected"}`} />
            <span>{connected ? "Live" : "Connecting..."}</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="stats">
          <div className="stat-card">
            <div className="stat-card-header">
              <div className="stat-icon total">
                <LayersIcon />
              </div>
            </div>
            <span className="stat-value total">{reviews.length}</span>
            <span className="stat-label">Total Reviews</span>
          </div>
          <div className="stat-card">
            <div className="stat-card-header">
              <div className="stat-icon running">
                <LoaderIcon />
              </div>
            </div>
            <span className="stat-value running">{runningCount}</span>
            <span className="stat-label">Running</span>
          </div>
          <div className="stat-card">
            <div className="stat-card-header">
              <div className="stat-icon completed">
                <CheckCircleIcon />
              </div>
            </div>
            <span className="stat-value completed">{completedCount}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-card">
            <div className="stat-card-header">
              <div className="stat-icon failed">
                <AlertCircleIcon />
              </div>
            </div>
            <span className="stat-value failed">{failedCount}</span>
            <span className="stat-label">Failed</span>
          </div>
        </div>

        <section className="reviews-section">
          <h2>Recent Activity</h2>
          {reviews.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <InboxIcon />
              </div>
              <p>Waiting for PR events...</p>
              <p className="empty-hint">
                When a pull request is created, real-time analysis will appear here.
              </p>
            </div>
          ) : (
            <div className="reviews-list">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
