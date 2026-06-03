const steps = [
  {
    step: "01",
    title: "Paste a link or upload an image",
    desc: "Enter any article URL or drop an image file into the tool.",
  },
  {
    step: "02",
    title: "We run multi-layer checks",
    desc: "We scan fact-check databases, reverse image search, metadata, and AI detection models simultaneously.",
  },
  {
    step: "03",
    title: "GenAI explains the verdict",
    desc: "An AI model summarises all evidence and gives you a plain-language explanation with a confidence score.",
  },
];

export default function HowItWorks() {
  return (
    <section id="howitworks" style={styles.section}>
      <div style={styles.inner}>
        <h2 style={styles.heading}>How it works</h2>
        <p style={styles.subtext}>Three steps, a few seconds, clear results.</p>
        <div style={styles.grid}>
          {steps.map((s) => (
            <div key={s.step} style={styles.card}>
              <span style={styles.stepNum}>{s.step}</span>
              <h3 style={styles.stepTitle}>{s.title}</h3>
              <p style={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    background: "var(--color-surface)",
    borderTop: "1px solid var(--color-divider)",
    borderBottom: "1px solid var(--color-divider)",
    padding: "var(--space-16) var(--space-6)",
    marginBottom: "var(--space-10)",
  },
  inner: {
    maxWidth: "900px",
    margin: "0 auto",
    textAlign: "center",
  },
  heading: {
    fontSize: "var(--text-xl)",
    fontWeight: 800,
    color: "var(--color-text)",
    marginBottom: "var(--space-2)",
    letterSpacing: "-0.02em",
  },
  subtext: {
    fontSize: "var(--text-sm)",
    color: "var(--color-text-muted)",
    marginBottom: "var(--space-10)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "var(--space-6)",
    textAlign: "left",
  },
  card: {
    background: "var(--color-surface-2)",
    border: "1px solid var(--color-border)",
    borderRadius: "var(--radius-xl)",
    padding: "var(--space-6)",
  },
  stepNum: {
    display: "block",
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: "var(--text-xl)",
    color: "var(--color-primary)",
    marginBottom: "var(--space-3)",
    opacity: 0.5,
  },
  stepTitle: {
    fontSize: "var(--text-base)",
    fontWeight: 700,
    color: "var(--color-text)",
    marginBottom: "var(--space-2)",
  },
  stepDesc: {
    fontSize: "var(--text-sm)",
    color: "var(--color-text-muted)",
    lineHeight: 1.65,
  },
};
