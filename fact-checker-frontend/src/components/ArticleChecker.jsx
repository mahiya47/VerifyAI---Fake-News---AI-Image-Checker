import { useState } from "react";
import ResultCard from "./ResultCard";

export default function ArticleChecker() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const isValidUrl = (val) => {
    try {
      new URL(val);
      return true;
    } catch {
      return false;
    }
  };

  const handleCheck = async () => {
    setError("");
    setResult(null);
    if (!url.trim()) {
      setError("Please enter an article URL.");
      return;
    }
    if (!isValidUrl(url)) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }
    setLoading(true);

    const response = await fetch("http://localhost:5000/api/article/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || "Something went wrong.");
      return;
    }

    setResult(data);
  };

  const handleClear = () => {
    setUrl("");
    setResult(null);
    setError("");
  };

  return (
    <section id="article" style={styles.section}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <div style={styles.iconWrap}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <div>
            <h2 style={styles.cardTitle}>Article Verification</h2>
            <p style={styles.cardDesc}>
              Paste a news article link to check its credibility
            </p>
          </div>
        </div>

        {/* Input row */}
        <div style={styles.inputRow}>
          <input
            style={{ ...styles.input, ...(error ? styles.inputError : {}) }}
            type="url"
            placeholder="https://example.com/news-article"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleCheck()}
            aria-label="Article URL"
          />
          <button
            style={styles.btnPrimary}
            onClick={handleCheck}
            disabled={loading}
          >
            {loading ? <Spinner /> : "Check"}
          </button>
          {(url || result) && (
            <button style={styles.btnGhost} onClick={handleClear}>
              Clear
            </button>
          )}
        </div>

        {/* Error */}
        {error && <p style={styles.errorText}>{error}</p>}

        {/* Loading skeleton */}
        {loading && (
          <div style={styles.skeletonWrap}>
            <p style={styles.skeletonLabel}>Checking article…</p>
            <SkeletonLine width="60%" />
            <SkeletonLine width="90%" />
            <SkeletonLine width="75%" />
          </div>
        )}

        {/* Result */}
        {result && !loading && <ResultCard result={result} type="article" />}
      </div>
    </section>
  );
}

function Spinner() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      style={{ animation: "spin 0.8s linear infinite" }}
    >
      <path
        d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83
        M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
      />
    </svg>
  );
}

function SkeletonLine({ width }) {
  return (
    <div
      style={{
        height: "13px",
        width,
        background: "var(--color-surface-dynamic)",
        borderRadius: "var(--radius-sm)",
        marginBottom: "var(--space-3)",
        animation: "shimmer 1.5s ease-in-out infinite",
      }}
    />
  );
}

const styles = {
  section: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "0 var(--space-6) var(--space-8)",
  },
  card: {
    background: "var(--color-surface)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-xl)",
    padding: "var(--space-8)",
    boxShadow: "var(--shadow-sm)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    marginBottom: "var(--space-6)",
  },
  iconWrap: {
    width: "44px",
    height: "44px",
    borderRadius: "var(--radius-lg)",
    background: "var(--color-primary-highlight)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardTitle: {
    fontSize: "var(--text-lg)",
    fontWeight: 700,
    color: "var(--color-text)",
    marginBottom: "2px",
  },
  cardDesc: {
    fontSize: "var(--text-sm)",
    color: "var(--color-text-muted)",
  },
  inputRow: {
    display: "flex",
    gap: "var(--space-3)",
    flexWrap: "wrap",
  },
  input: {
    flex: 1,
    minWidth: "200px",
    padding: "var(--space-3) var(--space-4)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-md)",
    fontSize: "var(--text-sm)",
    background: "var(--color-surface-2)",
    color: "var(--color-text)",
    outline: "none",
  },
  inputError: {
    borderColor: "var(--color-error)",
  },
  btnPrimary: {
    padding: "var(--space-3) var(--space-6)",
    background: "var(--color-primary)",
    color: "var(--color-text-inverse)",
    borderRadius: "var(--radius-md)",
    fontWeight: 600,
    fontSize: "var(--text-sm)",
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
    whiteSpace: "nowrap",
    minWidth: "80px",
    justifyContent: "center",
  },
  btnGhost: {
    padding: "var(--space-3) var(--space-4)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-md)",
    fontSize: "var(--text-sm)",
    color: "var(--color-text-muted)",
    background: "transparent",
  },
  errorText: {
    marginTop: "var(--space-2)",
    fontSize: "var(--text-xs)",
    color: "var(--color-error)",
  },
  skeletonWrap: {
    marginTop: "var(--space-6)",
    padding: "var(--space-4)",
    background: "var(--color-surface-offset)",
    borderRadius: "var(--radius-lg)",
  },
  skeletonLabel: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-muted)",
    marginBottom: "var(--space-3)",
  },
};
