const express = require("express");
const router = express.Router();
const multer = require("multer");
const { checkImage } = require("../controllers/imageController");

// Store uploaded image in memory (no disk needed for now)
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"), false);
    }
  },
});

// POST /api/image/check
router.post("/check", upload.single("image"), checkImage);

module.exports = router;
