const express = require("express");
const router = express.Router();
const { checkArticle } = require("../controllers/articleController");

// POST /api/article/check
router.post("/check", checkArticle);

module.exports = router;
