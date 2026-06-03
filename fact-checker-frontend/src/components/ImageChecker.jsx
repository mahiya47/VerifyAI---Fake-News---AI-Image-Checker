import { useState, useRef } from "react";
import ResultCard from "./ResultCard";

export default function ImageChecker() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const inputRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, WEBP, etc.)");
      return;
    }
    setError("");
    setFile(f);
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  };

  const handleCheck = async () => {
    if (!file) {
      setError("Please upload an image first.");
      return;
    }
    setLoading(true);
    setResult(null);
    setError("");

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("http://localhost:5000/api/image/check", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setLoading(false);

      if (!response.ok) {
        setError(
          data.error || "Something went wrong while analysing the image.",
        );
        return;
      }

      setResult(data);
    } catch (err) {
      console.error("Image check error:", err);
      setLoading(false);
      setError("Failed to reach the image analysis server.");
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError("");
  };

  return (
    <section id="image" style={styles.section}>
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
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <div>
            <h2 style={styles.cardTitle}>Image Verification</h2>
            <p style={styles.cardDesc}>
              Upload an image to detect if it is AI-generated or manipulated
            </p>
          </div>
        </div>

        {/* Drop zone */}
        {!preview && (
          <div
            style={{
              ...styles.dropZone,
              ...(dragging ? styles.dropZoneActive : {}),
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && inputRef.current.click()}
            aria-label="Upload image"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-text-faint)"
              strokeWidth="1.5"
            >
              <polyline points="16 16 12 12 8 16" />
              <line x1="12" y1="12" x2="12" y2="21" />
              <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
            </svg>
            <p style={styles.dropText}>
              Drag & drop an image, or{" "}
              <span style={styles.browseLink}>browse files</span>
            </p>
            <p style={styles.dropHint}>JPG, PNG, WEBP — up to 10MB</p>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>
        )}

        {/* Image preview */}
        {preview && (
          <div style={styles.previewWrap}>
            <img
              src={preview}
              alt="Uploaded preview"
              style={styles.previewImg}
            />
            <div style={styles.previewMeta}>
              <span style={styles.fileName}>{file.name}</span>
              <button
                style={styles.removeBtn}
                onClick={handleClear}
                aria-label="Remove image"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Remove
              </button>
            </div>
          </div>
        )}

        {/* Error */}
        {error && <p style={styles.errorText}>{error}</p>}

        {/* Check button */}
        {file && !loading && !result && (
          <button style={styles.btnPrimary} onClick={handleCheck}>
            Analyse Image
          </button>
        )}

        {/* Loading */}
        {loading && (
          <div style={styles.loadingWrap}>
            <div style={styles.loadingBar}>
              <div style={styles.loadingFill} />
            </div>
            <p style={styles.loadingLabel}>
              Running AI detection and reverse image search…
            </p>
          </div>
        )}

        {/* Result */}
        {result && !loading && <ResultCard result={result} type="image" />}
      </div>
    </section>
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
  dropZone: {
    border: "2px dashed var(--color-border)",
    borderRadius: "var(--radius-lg)",
    padding: "var(--space-12) var(--space-8)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "var(--space-3)",
    cursor: "pointer",
    background: "var(--color-surface-2)",
    textAlign: "center",
    transition: "border-color 180ms ease, background 180ms ease",
  },
  dropZoneActive: {
    borderColor: "var(--color-primary)",
    background: "var(--color-primary-highlight)",
  },
  dropText: {
    fontSize: "var(--text-sm)",
    color: "var(--color-text-muted)",
  },
  browseLink: {
    color: "var(--color-primary)",
    fontWeight: 600,
    textDecoration: "underline",
    cursor: "pointer",
  },
  dropHint: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-faint)",
  },
  previewWrap: {
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
    border: "1px solid var(--color-border)",
  },
  previewImg: {
    width: "100%",
    maxHeight: "260px",
    objectFit: "cover",
  },
  previewMeta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "var(--space-3) var(--space-4)",
    background: "var(--color-surface-offset)",
  },
  fileName: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-muted)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "200px",
  },
  removeBtn: {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-1)",
    fontSize: "var(--text-xs)",
    color: "var(--color-error)",
    fontWeight: 500,
    cursor: "pointer",
  },
  errorText: {
    marginTop: "var(--space-3)",
    fontSize: "var(--text-xs)",
    color: "var(--color-error)",
  },
  btnPrimary: {
    marginTop: "var(--space-5)",
    width: "100%",
    padding: "var(--space-3)",
    background: "var(--color-primary)",
    color: "var(--color-text-inverse)",
    borderRadius: "var(--radius-md)",
    fontWeight: 600,
    fontSize: "var(--text-sm)",
    cursor: "pointer",
  },
  loadingWrap: {
    marginTop: "var(--space-5)",
    textAlign: "center",
  },
  loadingBar: {
    height: "4px",
    background: "var(--color-surface-dynamic)",
    borderRadius: "var(--radius-full)",
    overflow: "hidden",
    marginBottom: "var(--space-3)",
  },
  loadingFill: {
    height: "100%",
    background: "var(--color-primary)",
    borderRadius: "var(--radius-full)",
    animation: "loadingBar 2.2s ease-in-out infinite",
  },
  loadingLabel: {
    fontSize: "var(--text-xs)",
    color: "var(--color-text-muted)",
  },
};
