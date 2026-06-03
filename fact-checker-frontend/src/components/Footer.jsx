export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.logo}>
          <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
            <circle
              cx="14"
              cy="14"
              r="13"
              stroke="var(--color-primary)"
              strokeWidth="2"
            />
            <path
              d="M8 14l4 4 8-8"
              stroke="var(--color-primary)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={styles.logoText}>VerifyAI</span>
        </div>
        <p style={styles.note}>
          Results are AI-assisted estimates. Always verify independently. Not
          liable for decisions made based on these results.
        </p>
        <p style={styles.copy}>© 2026 VerifyAI. Built with React.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderTop: "1px solid var(--color-divider)",
    padding: "var(--space-8) var(--space-6)",
    marginTop: "var(--space-12)",
  },
  inner: {
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "var(--space-3)",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
  },
  logoText: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: "var(--text-base)",
    color: "var(--color-text)",
  },
  note: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-faint)",
    maxWidth: "50ch",
    lineHeight: 1.6,
  },
  copy: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-faint)",
  },
};
