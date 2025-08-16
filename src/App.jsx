import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [results, setResults] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState("upload");

  useEffect(() => {
    // Fetch data from Python backend
    fetch('http://localhost:8000/api/data')  // Adjust port to match your Python server
      .then(response => response.json())
      .then(data => {
        
      })
      .catch(error => {
        console.error('Error:', error);
        
      });
  }, []);
  


  function handleFiles(e) {
    const fls = Array.from(e.target.files).slice(0, 10);
    setFiles(fls);
    const p = fls.map(f => ({ name: f.name, url: URL.createObjectURL(f) }));
    previews.forEach(pr => URL.revokeObjectURL(pr.url));
    setPreviews(p);
    setResults([]);
  }

  async function handleUpload() {
    if (files.length === 0) return;
    setUploading(true);
    const fd = new FormData();
    files.forEach(f => fd.append("files", f));
    try {
      const res = await axios.post("http://localhost:8000/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResults(res.data);
      setActiveTab("results");
    } catch (err) {
      console.error(err);
      alert("Upload failed – check console");
    } finally {
      setUploading(false);
    }
  }

  const previewMap = Object.fromEntries(previews.map(p => [p.name, p.url]));

  return (
    <div id="root">
      <div className="main-container">
        {/* Xbox-style Header */}
        <div className="header">
          <h1>
            <span className="xbox-logo">XBOX</span>
            PhotoRanker
          </h1>
          <div className="tagline">Rank Your Game Screenshots & Photos</div>
        </div>

        {/* Curved Navigation Tabs */}
        <div className="nav-tabs">
          <div 
            className={`nav-tab ${activeTab === "upload" ? "active" : ""}`}
            onClick={() => setActiveTab("upload")}
          >
            Upload
          </div>
          <div 
            className={`nav-tab ${activeTab === "preview" ? "active" : ""}`}
            onClick={() => setActiveTab("preview")}
          >
            Preview
          </div>
          <div 
            className={`nav-tab ${activeTab === "results" ? "active" : ""}`}
            onClick={() => setActiveTab("results")}
          >
            Results
          </div>
          <div 
            className={`nav-tab ${activeTab === "games" ? "active" : ""}`}
            onClick={() => setActiveTab("games")}
          >
            Games
          </div>
          <div 
            className={`nav-tab ${activeTab === "community" ? "active" : ""}`}
            onClick={() => setActiveTab("community")}
          >
            Community
          </div>
        </div>

        {/* Content Area */}
        <div className="content">
          {activeTab === "upload" && (
            <div className="upload-section">
              <h2>🎮 Upload Game Screenshots</h2>
              <div className="upload-description">
                Select up to 10 screenshots or photos to rank by our AI system. 
                Perfect for comparing your best gaming moments and achievements.
              </div>
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                onChange={handleFiles}
                className="file-input"
              />
              <div style={{ marginTop: 15 }}>
                <button 
                  onClick={handleUpload} 
                  disabled={uploading || files.length === 0}
                  className="btn-xbox"
                >
                  {uploading ? "⏳ Processing..." : "🚀 Analyze & Rank"}
                </button>
                {files.length > 0 && (
                  <span className="status-message">
                    {files.length} file{files.length !== 1 ? "s" : ""} ready for ranking
                  </span>
                )}
              </div>
            </div>
          )}

          {activeTab === "preview" && (
            <div className="preview-section">
              <h2>🖼️ Screenshot Preview</h2>
              {previews.length > 0 ? (
                <div>
                  <div className="upload-description">
                    Previewing {previews.length} selected screenshot{previews.length !== 1 ? "s" : ""}
                  </div>
                  <div className="preview-grid">
                    {previews.map(p => (
                      <div key={p.name} className="preview-item">
                        <img src={p.url} alt={p.name} />
                        <div className="preview-name">{p.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="empty-state">
                  No screenshots selected. Head to the Upload tab to choose your files.
                </div>
              )}
            </div>
          )}

          {activeTab === "results" && (
            <div className="results-section">
              <h2>🏆 Ranking Results</h2>
              {results.length > 0 ? (
                <div>
                  <div className="upload-description">
                    Your screenshots ranked by composition, lighting, and visual appeal
                  </div>
                  <div className="photo-grid">
                    {results.map((r, index) => (
                      <div key={r.filename} className="photo-card">
                        {index < 3 && (
                          <div className={`ranking-medal medal-${index + 1}`}>
                            {index + 1}
                          </div>
                        )}
                        <img src={previewMap[r.filename]} alt={r.filename} />
                        <div className="photo-info">
                          <div className="photo-filename">{r.filename}</div>
                          <div className="photo-score">
                            Score: {typeof r.score === "number" ? r.score.toFixed(2) : r.score}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="empty-state">
                  No results available. Upload some screenshots to see rankings!
                </div>
              )}
            </div>
          )}

          {activeTab === "games" && (
            <div className="results-section">
              <h2>🎮 Featured Games</h2>
              <div className="help-content">
                <h3>Top Gaming Screenshots This Month</h3>
                <p>Check out the highest-rated gaming screenshots from our community:</p>
                <p>• <strong>Halo Infinite:</strong> Epic battle scenes and landscapes</p>
                <p>• <strong>Forza Horizon:</strong> Stunning racing photography</p>
                <p>• <strong>Flight Simulator:</strong> Breathtaking aerial views</p>
                <p>• <strong>Cyberpunk 2077:</strong> Neon-lit cityscapes</p>
                
                <h3>Screenshot Tips</h3>
                <p>Get better rankings with these pro tips:</p>
                <p>• Use good lighting and contrast</p>
                <p>• Frame your subject with the rule of thirds</p>
                <p>• Capture action at the perfect moment</p>
                <p>• Avoid UI elements when possible</p>
              </div>
            </div>
          )}

          {activeTab === "community" && (
            <div className="results-section">
              <h2>👥 Community Features</h2>
              <div className="help-content">
                <h3>Connect with Fellow Gamers</h3>
                <p>Join our growing community of screenshot enthusiasts and gaming photographers.</p>
                
                <h3>Share Your Best Shots</h3>
                <p>Upload your highest-rated screenshots to compete in monthly contests and showcase your gaming moments.</p>
                
                <h3>Learn from the Pros</h3>
                <p>Get feedback from experienced gaming photographers and improve your screenshot techniques.</p>
                
                <h3>Coming Soon</h3>
                <p>• User profiles and portfolios</p>
                <p>• Screenshot competitions</p>
                <p>• Advanced filtering and search</p>
                <p>• Mobile app for Xbox Game Bar integration</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="footer">
          © 2004 Xbox PhotoRanker | 
          <a href="#">Privacy & Cookies</a> | 
          <a href="#">Terms of Use</a> | 
          <a href="#">Support</a> |
          <a href="#">Xbox Live</a>
        </div>
      </div>
    </div>
  );
}