import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

console.log('%c🌟 PhotoRanker.com Loading...', 'color: #4a6ba8; font-weight: bold; font-size: 14px;');
console.log('%cSystem initialized. Welcome to the future of photo ranking!', 'color: #666; font-style: italic;');
console.log('%cFor technical support, please contact webmaster@photoranker.com', 'color: #888; font-size: 10px;');

const showLoadingMessage = () => {
  const loadingDiv = document.createElement('div');
  loadingDiv.id = 'loading-splash';
  loadingDiv.innerHTML = `
    <div style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(45deg, #000000, #0d1e3a);
      color: #fff;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      z-index: 9999;
      font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
      overflow: auto;
      padding: 20px;
    ">
      <!-- Top Navigation Bar -->
      <div style="
        width: 100%;
        max-width: 1200px;
        display: flex;
        justify-content: space-between;
        border-bottom: 1px solid #444;
        padding-bottom: 8px;
        margin-bottom: 20px;
      ">
        <div style="
          font-size: 24px;
          font-weight: bold;
          color: #fff;
          text-shadow: 0 0 10px rgba(124, 179, 66, 0.7);
        ">XBOX</div>
        
        <div style="display: flex; gap: 15px;">
          <a style="color: #7cb342; text-decoration: none;">Home</a>
          <a style="color: #ccc; text-decoration: none;">Games</a>
          <a style="color: #ccc; text-decoration: none;">Hardware</a>
          <a style="color: #ccc; text-decoration: none;">Xbox Live</a>
          <a style="color: #ccc; text-decoration: none;">News and Events</a>
          <a style="color: #ccc; text-decoration: none;">Community</a>
          <a style="color: #ccc; text-decoration: none;">Discover Xbox</a>
          <a style="color: #ccc; text-decoration: none;">Support</a>
        </div>
      </div>
      
      <!-- Main Content -->
      <div style="
        width: 100%;
        max-width: 1200px;
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 30px;
      ">
        <!-- Left Column - Featured Games -->
        <div>
          <div style="
            background: linear-gradient(to bottom, #1a3a5f, #0d2440);
            border: 1px solid #2a4a6a;
            padding: 20px;
            margin-bottom: 20px;
          ">
            <h2 style="color: #7cb342; margin-top: 0; border-bottom: 1px solid #2a4a6a; padding-bottom: 10px;">
              Need for Speed™ Underground 2
            </h2>
            <p style="color: #ccc; font-size: 14px; line-height: 1.5;">
              Buckle up for high-risk street racing. Customize your ride and dominate the underground racing scene.
            </p>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="
              background: linear-gradient(to bottom, #1a3a5f, #0d2440);
              border: 1px solid #2a4a6a;
              padding: 15px;
            ">
              <h3 style="color: #7cb342; margin-top: 0;">Spyro™ A Hero's Tail</h3>
              <p style="color: #ccc; font-size: 13px;">
                Meet your new hero. He's purple, he's cute, and he's all fired up.
              </p>
            </div>
            
            <div style="
              background: linear-gradient(to bottom, #1a3a5f, #0d2440);
              border: 1px solid #2a4a6a;
              padding: 15px;
            ">
              <h3 style="color: #7cb342; margin-top: 0;">GoldenEye: Rogue Agent™</h3>
              <p style="color: #ccc; font-size: 13px;">
                For the first time ever, be the villain in a Bond game!
              </p>
            </div>
            
            <div style="
              background: linear-gradient(to bottom, #1a3a5f, #0d2440);
              border: 1px solid #2a4a6a;
              padding: 15px;
            ">
              <h3 style="color: #7cb342; margin-top: 0;">Blinx® 2</h3>
              <p style="color: #ccc; font-size: 13px;">
                Master of Time & Space: Fight the pig gang and stop time from disappearing.
              </p>
            </div>
            
            <div style="
              background: linear-gradient(to bottom, #1a3a5f, #0d2440);
              border: 1px solid #2a4a6a;
              padding: 15px;
            ">
              <h3 style="color: #7cb342; margin-top: 0;">Halo 2</h3>
              <p style="color: #ccc; font-size: 13px;">
                The epic sequel continues Master Chief's fight against the Covenant.
              </p>
            </div>
          </div>
        </div>
        
        <!-- Right Column - Xbox Live and Upcoming -->
        <div>
          <div style="
            background: linear-gradient(to bottom, #1a3a5f, #0d2440);
            border: 1px solid #2a4a6a;
            padding: 20px;
            margin-bottom: 20px;
          ">
            <h3 style="color: #7cb342; margin-top: 0; border-bottom: 1px solid #2a4a6a; padding-bottom: 10px;">
              Xbox Live™ Arcade
            </h3>
            <p style="color: #ccc; font-size: 14px;">
              Download classic arcade titles and play with your friends online. Experience the future of gaming!
            </p>
          </div>
          
          <div style="
            background: linear-gradient(to bottom, #1a3a5f, #0d2440);
            border: 1px solid #2a4a6a;
            padding: 20px;
          ">
            <h3 style="color: #7cb342; margin-top: 0; border-bottom: 1px solid #2a4a6a; padding-bottom: 10px;">
              Upcoming Games
            </h3>
            <ul style="color: #ccc; padding-left: 20px; font-size: 14px;">
              <li style="margin-bottom: 8px;">Halo 2 Tips and Info</li>
              <li style="margin-bottom: 8px;">Upcoming Halo 2 News</li>
              <li style="margin-bottom: 8px;">Forza Motorsport Preview</li>
              <li style="margin-bottom: 8px;">Fable: The Lost Chapters</li>
            </ul>
          </div>
        </div>
      </div>
      
      <!-- Progress Bar -->
      <div style="
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        background: rgba(0, 0, 0, 0.7);
        padding: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
      ">
        <div style="
          width: 300px;
          height: 20px;
          background: #111;
          border: 1px solid #444;
          overflow: hidden;
          margin-bottom: 10px;
        ">
          <div id="progress-bar" style="
            height: 100%;
            background: linear-gradient(to right, #7cb342, #8bc34a);
            width: 0%;
            transition: width 0.3s ease;
          "></div>
        </div>
        <div style="font-size: 12px; color: #7cb342;">
          Loading PhotoRanker...
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(loadingDiv);
  
  let progress = 0;
  const progressBar = document.getElementById('progress-bar');
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loadingDiv.style.opacity = '0';
        setTimeout(() => loadingDiv.remove(), 500);
      }, 500);
    }
    progressBar.style.width = progress + '%';
  }, 150);
};

showLoadingMessage();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

window.addEventListener('load', () => {
  console.log('%c✅ PhotoRanker.com fully loaded!', 'color: green; font-weight: bold;');
});

document.addEventListener('contextmenu', (e) => {
  console.log('Right-click detected! Remember: This site is best viewed with Internet Explorer 6.0+');
});

const detectBrowser = () => {
  const ua = navigator.userAgent;
  let browser = 'Unknown';
  
  if (ua.indexOf('MSIE') !== -1) browser = 'Internet Explorer';
  else if (ua.indexOf('Firefox') !== -1) browser = 'Mozilla Firefox';
  else if (ua.indexOf('Chrome') !== -1) browser = 'Google Chrome';
  else if (ua.indexOf('Safari') !== -1) browser = 'Safari';
  else if (ua.indexOf('Opera') !== -1) browser = 'Opera';
  
  console.log(`%cDetected browser: ${browser}`, 'color: #666; font-size: 10px;');
  
  if (browser !== 'Internet Explorer' && browser !== 'Unknown') {
    setTimeout(() => {
      console.log('%cNote: This site is optimized for Internet Explorer 6.0+. Some features may not work properly in other browsers.', 'color: orange; font-size: 10px; font-style: italic;');
    }, 2000);
  }
};

detectBrowser();