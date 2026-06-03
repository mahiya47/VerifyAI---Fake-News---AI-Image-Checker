import { useState, useEffect } from "react";

export default function Navbar() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const saved = prefersDark ? "dark" : "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        {/* Logo */}
        <div style={styles.logo}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-label="VerifyAI logo"
          >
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

        {/* Nav links */}
        <div style={styles.links}>
          <a href="#article" style={styles.link}>
            Article Check
          </a>
          <a href="#image" style={styles.link}>
            Image Check
          </a>
          <a href="#howitworks" style={styles.link}>
            How It Works
          </a>
        </div>

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          style={styles.themeBtn}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="5" />
              <path
                d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42
                M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
              />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "var(--color-surface)",
    borderBottom: "1px solid var(--color-divider)",
    boxShadow: "var(--shadow-sm)",
  },
  inner: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 var(--space-6)",
    height: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--space-6)",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-2)",
  },
  logoText: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: "var(--text-lg)",
    color: "var(--color-text)",
    letterSpacing: "-0.02em",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
    flex: 1,
    justifyContent: "center",
  },
  link: {
    textDecoration: "none",
    fontSize: "var(--text-sm)",
    fontWeight: 500,
    color: "var(--color-text-muted)",
    padding: "var(--space-1) 0",
  },
  themeBtn: {
    color: "var(--color-text-muted)",
    padding: "var(--space-2)",
    borderRadius: "var(--radius-md)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};
