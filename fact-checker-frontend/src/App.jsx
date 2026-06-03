import "./styles/globals.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ArticleChecker from "./components/ArticleChecker";
import ImageChecker from "./components/ImageChecker";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes shimmer {
          0%   { opacity: 0.5; }
          50%  { opacity: 1; }
          100% { opacity: 0.5; }
        }
        @keyframes loadingBar {
          0%   { width: 0%; margin-left: 0; }
          50%  { width: 70%; margin-left: 15%; }
          100% { width: 0%; margin-left: 100%; }
        }
        nav a:hover { color: var(--color-primary) !important; }
        button:hover:not(:disabled) { opacity: 0.88; }
        button:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>
      <a
        href="#main"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <HowItWorks />
        <ArticleChecker />
        <ImageChecker />
      </main>
      <Footer />
    </>
  );
}
