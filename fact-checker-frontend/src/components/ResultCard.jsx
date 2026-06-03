export default function ResultCard({ result, type }) {
  const verdictConfig = {
    real: {
      label: "Likely Real",
      color: "var(--color-success)",
      bg: "var(--color-success-highlight)",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    fake: {
      label: "Likely Fake",
      color: "var(--color-error)",
      bg: "var(--color-error-highlight)",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      ),
    },
    suspicious: {
      label: "Suspicious",
      color: "var(--color-warning)",
      bg: "var(--color-warning-highlight)",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path
            d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71
            3.86a2 2 0 0 0-3.42 0z"
          />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
    "ai-generated": {
      label: "AI Generated",
      color: "var(--color-error)",
      bg: "var(--color-error-highlight)",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      ),
    },
    unknown: {
      label: "Not Enough Evidence",
      color: "var(--color-text-muted)",
      bg: "var(--color-surface-offset)",
      icon: (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
  };

  const cfg = verdictConfig[result.verdict] || verdictConfig.unknown;

  return (
    <div style={styles.wrap}>
      {/* Verdict badge */}
      <div style={{ ...styles.verdictRow, background: cfg.bg }}>
        <span style={{ ...styles.verdictIcon, color: cfg.color }}>
          {cfg.icon}
        </span>
        <div>
          <span style={{ ...styles.verdictLabel, color: cfg.color }}>
            {cfg.label}
          </span>
          <span style={styles.confidence}>{result.confidence}% confidence</span>
        </div>
        {/* Confidence bar */}
        <div style={styles.barTrack}>
          <div
            style={{
              ...styles.barFill,
              width: `${result.confidence}%`,
              background: cfg.color,
            }}
          />
        </div>
      </div>

      {/* Summary */}
      <p style={styles.summary}>{result.summary}</p>

      {/* Sources / checks */}
      {result.sources && result.sources.length > 0 && (
        <div style={styles.sources}>
          <p style={styles.sourcesTitle}>Checks Performed</p>
          {result.sources.map((s, i) => (
            <div key={i} style={styles.sourceItem}>
              <span style={styles.sourceDot} />
              <span style={styles.sourceName}>{s.name}</span>
              <span style={styles.sourceLabel}>{s.label}</span>
              {s.url && s.url !== "#" && (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.sourceLink}
                >
                  View ↗
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Disclaimer */}
      <p style={styles.disclaimer}>
        ⚠ This result is AI-assisted and not a final judgement. Always verify
        with trusted sources independently.
      </p>
    </div>
  );
}

const styles = {
  wrap: {
    marginTop: "var(--space-6)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
    background: "var(--color-surface-2)",
  },
  verdictRow: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-3)",
    padding: "var(--space-4) var(--space-5)",
    flexWrap: "wrap",
  },
  verdictIcon: {
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
  },
  verdictLabel: {
    fontWeight: 700,
    fontSize: "var(--text-base)",
    fontFamily: "var(--font-display)",
    display: "block",
  },
  confidence: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-muted)",
    display: "block",
  },
  barTrack: {
    flex: 1,
    minWidth: "80px",
    height: "6px",
    background: "oklch(from var(--color-border) l c h / 0.5)",
    borderRadius: "var(--radius-full)",
    overflow: "hidden",
    marginLeft: "auto",
  },
  barFill: {
    height: "100%",
    borderRadius: "var(--radius-full)",
    transition: "width 0.6s cubic-bezier(0.16,1,0.3,1)",
  },
  summary: {
    padding: "var(--space-4) var(--space-5)",
    fontSize: "var(--text-sm)",
    color: "var(--color-text)",
    lineHeight: 1.7,
    borderBottom: "1px solid var(--color-divider)",
  },
  sources: {
    padding: "var(--space-4) var(--space-5)",
    borderBottom: "1px solid var(--color-divider)",
  },
  sourcesTitle: {
    fontSize: "var(--text-xs)",
    fontWeight: 600,
    color: "var(--color-text-faint)",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    marginBottom: "var(--space-3)",
  },
  sourceItem: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    marginBottom: "var(--space-2)",
    flexWrap: "wrap",
  },
  sourceDot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "var(--color-primary)",
    flexShrink: 0,
  },
  sourceName: {
    fontSize: "var(--text-xs)",
    fontWeight: 600,
    color: "var(--color-text)",
  },
  sourceLabel: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-muted)",
    flex: 1,
  },
  sourceLink: {
    fontSize: "var(--text-xs)",
    color: "var(--color-primary)",
    textDecoration: "none",
    fontWeight: 500,
  },
  disclaimer: {
    padding: "var(--space-3) var(--space-5)",
    fontSize: "var(--text-xs)",
    color: "var(--color-text-faint)",
    background: "var(--color-surface-offset)",
  },
};
