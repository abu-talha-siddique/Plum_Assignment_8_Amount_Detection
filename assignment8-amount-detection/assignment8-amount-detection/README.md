# Assignment 8 - AI-Powered Amount Detection (Starter Project)

This repository contains a starter MERN-style project (Express backend + React frontend)
that implements a simple OCR → normalization → classification pipeline for extracting
amounts from medical receipts/bills.

## Contents

- `/backend` - Express backend with endpoints and tesseract.js OCR integration.
- `/frontend` - Simple React frontend to upload receipts or paste text and view JSON output.

## How to run

1. **Backend**
   - `cd backend`
   - `npm install`
   - `npm start`
   - Backend runs at `http://localhost:5000`

2. **Frontend**
   - `cd frontend`
   - `npm install`
   - `npm start`
   - Frontend runs at `http://localhost:3000` and calls the backend at `http://localhost:5000`

## Notes & Recommendations

- `tesseract.js` performs OCR in Node but may download language models on first run; you need internet for that step.
- This starter project **does not require MongoDB**. If you want persistence, you can add `MONGO_URI` and a small Mongoose model.
- The normalization and classification logic is intentionally simple and heuristic-based — suitable for demonstration and further improvement.
