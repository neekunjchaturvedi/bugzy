import { useState } from "react";
import type { PRReview } from "../types";
import { EventTimeline } from "./EventTimeline";

interface ReviewCardProps {
  review: PRReview;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);

  const verdictStyles = {
    APPROVE: {
      color: "var(--accent-green)",
      background: "var(--accent-green-soft)",
      borderColor: "rgba(16, 185, 129, 0.3)",
    },
    REQUEST_CHANGES: {
      color: "var(--accent-orange)",
      background: "var(--accent-orange-soft)",
      borderColor: "rgba(245, 158, 11, 0.3)",
    },
    COMMENT: {
      color: "var(--accent-blue)",
      background: "var(--accent-blue-soft)",
      borderColor: "rgba(59, 130, 246, 0.3)",
    },
  } as const;

  const currentVerdictStyle = review.verdict
    ? verdictStyles[review.verdict as keyof typeof verdictStyles]
    : null;

  const timeAgo = getTimeAgo(review.createdAt);
  const duration = review.completedAt
    ? getDuration(review.createdAt, review.completedAt)
    : "Analyzing...";

  return (
    <div className={`review-card ${review.status}`}>
      <div className="review-header" onClick={() => setExpanded(!expanded)}>
        <div className="review-title-section">
          <h3 className="review-title">
            <a
              href={review.prUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              {review.prTitle}
            </a>
          </h3>
          <div className="review-meta">
            <span className="badge repo-badge">{review.repo}</span>
            <span className="badge pr-badge">#{review.prNumber}</span>
            <span className={`badge status-${review.status}`}>
              {review.status}
            </span>
            {review.verdict && currentVerdictStyle && (
              <span
                className="badge verdict-badge"
                style={{
                  color: currentVerdictStyle.color,
                  background: currentVerdictStyle.background,
                  borderColor: currentVerdictStyle.borderColor,
                  border: `1px solid ${currentVerdictStyle.borderColor}`,
                }}
              >
                {review.verdict.replace("_", " ")}
              </span>
            )}
          </div>
          <div className="review-time">
            <span>{timeAgo}</span>
            <span className="separator">·</span>
            <span>{duration}</span>
          </div>
        </div>
        <div
          className="expand-icon"
          style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <ChevronIcon />
        </div>
      </div>

      {expanded && (
        <div className="review-body">
          <div className="review-events">
            <EventTimeline events={review.events} expanded={true} />
          </div>

          {review.review && (
            <div className="review-content">
              <h4>AI Analysis</h4>
              <div className="review-text">
                <pre>{review.review}</pre>
              </div>
            </div>
          )}
        </div>
      )}

      {!expanded && review.events.length > 0 && (
        <div className="review-events-collapsed">
          <EventTimeline events={[review.events[review.events.length - 1]]} />
        </div>
      )}
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function getTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function getDuration(start: string, end: string): string {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const seconds = Math.floor((endDate.getTime() - startDate.getTime()) / 1000);

  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
}
