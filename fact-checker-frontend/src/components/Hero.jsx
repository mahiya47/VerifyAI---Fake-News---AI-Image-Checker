export default function Hero() {
  return (
    <section style={styles.section}>
      <div style={styles.badge}>
        <span style={styles.dot}></span>
        AI-Powered Verification
      </div>

      <h1 style={styles.heading}>
        Is it Real or <span style={styles.accent}>Fake?</span>
      </h1>

      <p style={styles.subtext}>
        Paste an article link or upload an image. VerifyAI checks it against
        trusted fact-check databases, reverse image search, and AI detection
        models to give you a clear verdict.
      </p>

      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>2 Tools</span>
          <span style={styles.statLabel}>Article + Image</span>
        </div>
        <div style={styles.statDivider}></div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>GenAI</span>
          <span style={styles.statLabel}>Powered Explanation</span>
        </div>
        <div style={styles.statDivider}></div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>Free</span>
          <span style={styles.statLabel}>No sign-up needed</span>
        </div>
      </div>

      <div style={styles.arrowDown}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-text-faint)"
          strokeWidth="2"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}

const styles = {
  section: {
    maxWidth: "700px",
    margin: "0 auto",
    padding: "var(--space-16) var(--space-6) var(--space-10)",
    textAlign: "center",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--space-2)",
    background: "var(--color-primary-highlight)",
    color: "var(--color-primary)",
    fontSize: "var(--text-xs)",
    fontWeight: 600,
    padding: "var(--space-1) var(--space-3)",
    borderRadius: "var(--radius-full)",
    marginBottom: "var(--space-5)",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  dot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "var(--color-primary)",
    display: "inline-block",
  },
  heading: {
    fontSize: "var(--text-xl)",
    fontWeight: 800,
    color: "var(--color-text)",
    marginBottom: "var(--space-4)",
    letterSpacing: "-0.03em",
  },
  accent: {
    color: "var(--color-primary)",
  },
  subtext: {
    fontSize: "var(--text-base)",
    color: "var(--color-text-muted)",
    lineHeight: 1.7,
    maxWidth: "55ch",
    margin: "0 auto var(--space-8)",
  },
  stats: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "var(--space-6)",
    flexWrap: "wrap",
    marginBottom: "var(--space-8)",
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2px",
  },
  statNumber: {
    fontSize: "var(--text-base)",
    fontWeight: 700,
    color: "var(--color-text)",
    fontFamily: "var(--font-display)",
  },
  statLabel: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-faint)",
  },
  statDivider: {
    width: "1px",
    height: "32px",
    background: "var(--color-border)",
  },
  arrowDown: {
    display: "flex",
    justifyContent: "center",
    animation: "bounce 2s infinite",
  },
};
