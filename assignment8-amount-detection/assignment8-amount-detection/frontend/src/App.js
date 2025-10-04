import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = new FormData();
      if (file) form.append('file', file);
      if (text) form.append('text', text);
      const resp = await axios.post('http://localhost:5000/api/detect', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(resp.data);
    } catch (err) {
      console.error(err);
      alert('Request failed. Make sure backend is running on http://localhost:5000');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      fontFamily: "Segoe UI, sans-serif",
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
        padding: "30px",
        width: "100%",
        maxWidth: "700px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
          💵 Assignment 8 - Amount Detection
        </h2>

        <form onSubmit={onSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "6px" }}>
              Upload Receipt Image
            </label>
            <input
              type="file"
              onChange={e => setFile(e.target.files[0])}
              style={{
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                width: "100%",
                cursor: "pointer"
              }}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold", display: "block", marginBottom: "6px" }}>
              Or Paste Raw Text
            </label>
            <textarea
              rows={6}
              cols={60}
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Paste extracted text here..."
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                fontFamily: "monospace",
                resize: "vertical"
              }}
            />
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "12px 25px",
                background: loading ? "#ccc" : "linear-gradient(90deg, #667eea, #764ba2)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "bold",
                fontSize: "16px",
                transition: "0.3s ease"
              }}
            >
              {loading ? "Processing..." : "Run Detection"}
            </button>
          </div>
        </form>

        {result && (
          <div style={{ marginTop: "25px" }}>
            <h3 style={{ color: "#444", marginBottom: "10px" }}>📊 Result</h3>
            <pre style={{
              background: "#f9f9f9",
              padding: "15px",
              borderRadius: "8px",
              fontSize: "14px",
              border: "1px solid #ddd",
              maxHeight: "400px",
              overflow: "auto"
            }}>
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
