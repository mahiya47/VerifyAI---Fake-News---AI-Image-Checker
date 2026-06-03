# VerifyAI — Fake News & AI Image Checker

VerifyAI is a full-stack web application that helps users analyze whether a news article may be misleading and whether an uploaded image may be AI-generated or suspicious.

It includes:

- Article verification using URL input
- Google Fact Check API integration
- Gemini AI summary and confidence scoring
- Image upload and analysis
- EXIF metadata extraction for JPEG images
- React frontend and Node.js/Express backend

## Features

### Article verification

- Accepts a news article URL
- Extracts article text from the webpage
- Checks for related fact-check results using Google Fact Check Tools API
- Uses Gemini API to generate a verdict, confidence score, and explanation

### Image verification

- Accepts uploaded image files
- Reads basic image metadata such as file name, type, and size
- Extracts EXIF metadata when available (camera, time, resolution, GPS presence)
- Returns a prototype authenticity result

## Tech stack

### Frontend

- React
- Vite
- CSS

### Backend

- Node.js
- Express.js
- Multer
- Axios
- Cheerio
- exif-parser
- Google Generative AI SDK

## Project structure

```text
verifyai-fake-news-image-checker/
├── fact-checker-frontend/
├── fact-checker-backend/
├── README.md
└── .gitignore
```

## Environment variables

Create a `.env` file inside `fact-checker-backend/` and add:

```env
PORT=5000
GOOGLE_FACTCHECK_API_KEY=your_google_factcheck_key
GEMINI_API_KEY=your_gemini_api_key
```

## How to run locally

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/verifyai-fake-news-image-checker.git
cd verifyai-fake-news-image-checker
```

### 2. Start backend

```bash
cd fact-checker-backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Start frontend

Open a new terminal:

```bash
cd fact-checker-frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Current status

This project is a working prototype.

### Working

- Article URL checking
- Fact Check API integration
- Gemini-powered article analysis
- Image upload
- Basic image metadata extraction
- EXIF metadata extraction for supported images

### In progress

- Real AI-image detection API integration
- Reverse image search integration
- Better confidence logic for article truth detection

## Important note

This tool should be treated as an AI-assisted verification prototype, not a final source of truth. AI models can be wrong, so results should always be cross-checked with trusted sources.

## Author

Built by Sourabh Mahiya as a learning project while practicing full-stack development with React, Node.js, APIs, and AI tools.
