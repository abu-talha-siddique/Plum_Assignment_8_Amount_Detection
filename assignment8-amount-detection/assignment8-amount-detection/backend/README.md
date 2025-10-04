# Assignment 8 - Backend (Express)

## Quick start

1. `cd backend`
2. `npm install`
3. `npm start`
4. Server runs on http://localhost:5000

## Endpoints

- `GET /` - health check
- `POST /api/ocr-text` - form-data file 'file' or JSON `{ "text": "..." }`
- `POST /api/normalize` - JSON `{ "text": "..." }`
- `POST /api/classify` - JSON `{ "text": "...", "amounts": [1200, 1000] }`
- `POST /api/detect` - full pipeline; accepts form-data 'file' or JSON `{ "text": "..." }`

## Notes

- This is a starter implementation using `tesseract.js` for OCR.
- No MongoDB is required to run this project. If you want to add persistence,
  add `MONGO_URI` environment variable and a simple model.
