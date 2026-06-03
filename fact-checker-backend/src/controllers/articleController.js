require("dotenv").config();
const axios = require("axios");
const cheerio = require("cheerio");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ─── Step 1: Fetch article text from URL ─────────────────────────────────────
const fetchArticleText = async (url) => {
  try {
    const { data } = await axios.get(url, {
      timeout: 8000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
      },
    });
    const $ = cheerio.load(data);

    // Remove scripts, styles, nav, footer noise
    $("script, style, nav, footer, header, aside, noscript").remove();

    // Extract main text
    const title = $("title").text().trim();
    const bodyText = $("article, main, .content, .post-body, body")
      .first()
      .text()
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 3000); // limit to 3000 chars for API

    return { title, bodyText };
  } catch (err) {
    throw new Error(
      "Could not fetch article. The site may have blocked access.",
    );
  }
};

// ─── Step 2: Check Google Fact Check API ─────────────────────────────────────
const checkFactDatabase = async (query) => {
  try {
    const apiKey = process.env.GOOGLE_FACTCHECK_API_KEY;
    const response = await axios.get(
      "https://factchecktools.googleapis.com/v1alpha1/claims:search",
      {
        params: {
          query: query.slice(0, 200),
          key: apiKey,
          languageCode: "en",
        },
        timeout: 6000,
      },
    );

    const claims = response.data.claims || [];

    if (claims.length === 0) {
      return {
        found: false,
        label: "No matching fact-checks found in database",
        details: [],
      };
    }

    const details = claims.slice(0, 3).map((c) => ({
      claim: c.text,
      claimant: c.claimant || "Unknown",
      rating: c.claimReview?.[0]?.textualRating || "Unrated",
      publisher: c.claimReview?.[0]?.publisher?.name || "Unknown",
      url: c.claimReview?.[0]?.url || "#",
    }));

    return {
      found: true,
      label: `${claims.length} related fact-check(s) found`,
      details,
    };
  } catch (err) {
    return {
      found: false,
      label: "Fact-check database unavailable",
      details: [],
    };
  }
};

// ─── Step 3: Use Gemini to analyse and summarise ──────────────────────────────
const analyseWithGemini = async (articleText, title, factCheckData) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const factCheckSummary = factCheckData.found
      ? factCheckData.details
          .map(
            (d) =>
              `- Claim: "${d.claim}" | Rating: ${d.rating} | By: ${d.publisher}`,
          )
          .join("\n")
      : "No related fact-checks found in database.";

    const prompt = `
You are a fact-checking assistant. Analyse this article and give a verdict.

Article Title: ${title}

Article Text (first 3000 chars):
${articleText}

Related Fact-Check Database Results:
${factCheckSummary}

Based on the above, respond ONLY in this exact JSON format (no extra text):
{
  "verdict": "real" | "fake" | "suspicious" | "unknown",
  "confidence": <number between 0 and 100>,
  "summary": "<2-3 sentence plain English explanation of why this verdict was given>"
}

Rules:
- "real" = article appears credible and no false claims found
- "fake" = article contains clearly false or debunked claims
- "suspicious" = article has unverified claims or sensational writing
- "unknown" = not enough information to judge
- Keep summary under 60 words
- Be honest, do not guess if there is not enough information
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Extract JSON from Gemini response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Gemini did not return valid JSON");

    const parsed = JSON.parse(jsonMatch[0]);
    return parsed;
  } catch (err) {
    console.error("Gemini error:", err.message);
    return {
      verdict: "unknown",
      confidence: 0,
      summary:
        "AI analysis failed. Please try again or check the article manually.",
    };
  }
};

// ─── Main controller ──────────────────────────────────────────────────────────
const checkArticle = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) return res.status(400).json({ error: "URL is required." });
    try {
      new URL(url);
    } catch {
      return res.status(400).json({ error: "Invalid URL format." });
    }

    // 1. Fetch article text
    const { title, bodyText } = await fetchArticleText(url);

    // 2. Check fact-check database
    const factCheckData = await checkFactDatabase(
      title + " " + bodyText.slice(0, 300),
    );

    // 3. Analyse with Gemini
    const aiAnalysis = await analyseWithGemini(bodyText, title, factCheckData);

    // 4. Build sources list
    const sources = [
      {
        name: "Google Fact Check API",
        label: factCheckData.label,
        url: factCheckData.details?.[0]?.url || null,
      },
      {
        name: "AI Analysis (Gemini)",
        label: `Confidence: ${aiAnalysis.confidence}%`,
      },
    ];

    // Add individual fact-check results if found
    if (factCheckData.found) {
      factCheckData.details.forEach((d) => {
        sources.push({
          name: d.publisher,
          label: `"${d.claim.slice(0, 60)}..." — ${d.rating}`,
          url: d.url,
        });
      });
    }

    return res.status(200).json({
      verdict: aiAnalysis.verdict,
      confidence: aiAnalysis.confidence,
      summary: aiAnalysis.summary,
      sources,
      checkedUrl: url,
      title,
    });
  } catch (error) {
    console.error("Article check error:", error.message);
    return res
      .status(500)
      .json({ error: error.message || "Failed to check article." });
  }
};

module.exports = { checkArticle };
