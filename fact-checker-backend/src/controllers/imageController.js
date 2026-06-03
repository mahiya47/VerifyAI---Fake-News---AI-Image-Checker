const exifParser = require("exif-parser");

const checkImage = async (req, res) => {
  try {
    // 1) Basic validation
    if (!req.file) {
      return res.status(400).json({ error: "Image file is required." });
    }

    const fileName = req.file.originalname;
    const fileSizeMB = (req.file.size / (1024 * 1024)).toFixed(2);
    const mimeType = req.file.mimetype;

    // 2) Try to read EXIF metadata from the image buffer
    let exifInfo = null;
    try {
      const parser = exifParser.create(req.file.buffer);
      const result = parser.parse();

      exifInfo = {
        hasExif: Object.keys(result.tags || {}).length > 0,
        cameraMake: result.tags.Make || null,
        cameraModel: result.tags.Model || null,
        lensModel: result.tags.LensModel || null,
        width: result.imageSize?.width || null,
        height: result.imageSize?.height || null,
        // Date in EXIF is usually in UTC; keep raw string for now
        takenAt: result.tags.DateTimeOriginal || result.tags.CreateDate || null,
        orientation: result.tags.Orientation || null,
        iso: result.tags.ISO || null,
        exposureTime: result.tags.ExposureTime || null,
        fNumber: result.tags.FNumber || null,
        gpsPresent: !!(result.tags.GPSLatitude && result.tags.GPSLongitude),
      };
    } catch (e) {
      // Not fatal; many images simply have no EXIF or unsupported format
      exifInfo = {
        hasExif: false,
      };
    }

    // 3) Simple heuristic signals (still basic)
    const signals = [];

    if (!mimeType.startsWith("image/")) {
      signals.push("File type is not an image MIME type.");
    }

    if (Number(fileSizeMB) < 0.05) {
      signals.push(
        "File is very small; some AI images are aggressively compressed.",
      );
    }

    if (exifInfo && exifInfo.hasExif === false) {
      signals.push(
        "No EXIF metadata found. Many AI images have no camera EXIF data.",
      );
    } else if (exifInfo && exifInfo.hasExif) {
      signals.push(
        "EXIF metadata present; likely exported from a camera or editor.",
      );
    }

    // 4) Build a prototype verdict
    const verdict = "suspicious"; // keep cautious by default
    const confidence = 60;

    const summary =
      "This is a prototype analysis. The system has basic EXIF and size checks but no real AI-image or reverse-image detection yet, so do not treat this as a final authenticity decision.";

    const sources = [
      {
        name: "Image metadata (basic)",
        label: `Name: ${fileName} · Type: ${mimeType} · Size: ${fileSizeMB} MB`,
      },
    ];

    if (exifInfo) {
      if (exifInfo.hasExif) {
        sources.push({
          name: "EXIF metadata",
          label:
            `Camera: ${exifInfo.cameraMake || "?"} ${exifInfo.cameraModel || ""}`.trim() +
            (exifInfo.takenAt ? ` · Taken at: ${exifInfo.takenAt}` : "") +
            (exifInfo.width && exifInfo.height
              ? ` · Resolution: ${exifInfo.width}x${exifInfo.height}`
              : "") +
            (exifInfo.gpsPresent ? ` · GPS data present` : ""),
        });
      } else {
        sources.push({
          name: "EXIF metadata",
          label: "No readable EXIF metadata found in this image.",
        });
      }
    }

    sources.push(
      {
        name: "AI Detection",
        label: "Not implemented yet — placeholder result only.",
      },
      {
        name: "Reverse Image Search",
        label: "Not implemented yet — placeholder result only.",
      },
    );

    if (signals.length > 0) {
      sources.push({
        name: "Heuristic signals",
        label: signals.join(" "),
      });
    }

    return res.status(200).json({
      verdict,
      confidence,
      summary,
      sources,
      fileName,
      fileSizeMB,
      mimeType,
      exif: exifInfo,
    });
  } catch (error) {
    console.error("Image check error:", error.message);
    return res.status(500).json({ error: "Failed to check image." });
  }
};

module.exports = { checkImage };
