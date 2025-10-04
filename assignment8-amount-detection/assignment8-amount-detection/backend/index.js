const express = require('express');
const cors = require('cors');
const multer = require('multer');
const Tesseract = require('tesseract.js');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');   // <-- added

const upload = multer({ dest: 'uploads/' });

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health check
app.get('/', (req, res) => res.send({ status: 'assignment8 backend running' }));

// Helper: ensure image is in PNG
async function ensurePng(inputPath) {
  const ext = path.extname(inputPath).toLowerCase();
  if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
    return inputPath; // already supported
  }
  const outputPath = inputPath + '.png';
  await sharp(inputPath).png().toFile(outputPath);
  return outputPath;
}

// OCR endpoint
app.post('/api/ocr-text', upload.single('file'), async (req, res) => {
  try {
    if (req.body && req.body.text) {
      return res.json({ raw_text: req.body.text, confidence: 0.99 });
    }
    if (!req.file) return res.status(400).json({ error: 'Provide file or text' });

    let imagePath = path.resolve(req.file.path);
    imagePath = await ensurePng(imagePath);  // <-- convert if needed

    const { data } = await Tesseract.recognize(imagePath, 'eng');
    try { fs.unlinkSync(imagePath); } catch (e) {}

    res.json({ raw_text: data.text, confidence: data.confidence || 0.8 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'OCR failed', details: err.message });
  }
});

// Detect endpoint (strict line-based parsing)
app.post('/api/detect', upload.single('file'), async (req, res) => {
  try {
    let rawText = '';
    if (req.body && req.body.text) {
      rawText = req.body.text;
    } else if (req.file) {
      let imagePath = path.resolve(req.file.path);
      imagePath = await ensurePng(imagePath);  // <-- convert if needed
      const { data } = await Tesseract.recognize(imagePath, 'eng');
      rawText = data.text;
      try { fs.unlinkSync(imagePath); } catch (e) {}
    } else {
      return res.status(400).json({ error: 'Provide file or text' });
    }

    const lines = rawText.split(/\r?\n/).map(l => l.trim().toLowerCase()).filter(Boolean);
    const results = [];

    for (let line of lines) {
      let m = line.match(/total.*?\$([0-9]+(?:\.[0-9]{1,2})?)/i);
      if (m) {
        results.push({ type: 'total_bill', value: Number(m[1]), source: line });
        continue;
      }

      m = line.match(/cash.*?\$([0-9]+(?:\.[0-9]{1,2})?)/i);
      if (m) {
        results.push({ type: 'paid', value: Number(m[1]), source: line });
        continue;
      }

      m = line.match(/change.*?\$([0-9]+(?:\.[0-9]{1,2})?)/i);
      if (m) {
        results.push({ type: 'due', value: Number(m[1]), source: line });
        continue;
      }
    }

    res.json({ currency: 'USD', amounts: results, status: 'ok' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Detection failed', details: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Backend listening on', PORT));
