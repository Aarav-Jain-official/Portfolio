import React, { useState, useEffect } from 'react';

const RetroLanding = () => {
  const [powerOn, setPowerOn] = useState(false);

  // Automatically "turn on" the TV after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setPowerOn(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="tv-container">
      <style>{`
        /* Base Container */
        .tv-container {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background-color: #0a0a0a;
          overflow: hidden;
          font-family: 'Courier New', Courier, monospace;
          position: relative;
        }

        /* The actual "Screen" */
        .tv-screen {
          position: relative;
          width: 90vw;
          height: 80vh;
          max-width: 1200px;
          background-color: #111;
          border-radius: 50% / 10%; /* Creates the slight CRT curve */
          overflow: hidden;
          box-shadow: 0 0 40px rgba(255, 255, 255, 0.1), inset 0 0 50px rgba(0,0,0,0.8);
          border: 15px solid #222;
          transition: all 0.5s ease;
        }

        /* Power Off State (Black Screen) */
        .power-off {
          background-color: #000;
          opacity: 0;
        }

        /* Power On Animation */
        .power-on {
          animation: turn-on 1s cubic-bezier(0.23, 1, 0.32, 1) forwards;
        }

        /* SVG Noise / Static Background */
        .static-noise {
          position: absolute;
          top: -50%;
          left: -50%;
          right: -50%;
          bottom: -50%;
          width: 200%;
          height: 200%;
          background: transparent url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');
          opacity: 0.15;
          animation: noise-dance 0.2s infinite linear;
          pointer-events: none;
          z-index: 1;
        }

        /* CRT Scanlines */
        .scanlines {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%,
            rgba(0, 0, 0, 0.25) 50%
          );
          background-size: 100% 4px;
          z-index: 2;
          pointer-events: none;
        }

        /* Content inside the screen */
        .content {
          position: relative;
          z-index: 3;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: white;
          text-shadow: 2px 2px 0px rgba(0,255,255,0.5), -2px -2px 0px rgba(255,0,255,0.5);
        }

        h1 {
          font-size: 4rem;
          margin-bottom: 1rem;
          letter-spacing: 5px;
          text-transform: uppercase;
          animation: glitch 3s infinite;
        }

        p {
          font-size: 1.5rem;
          opacity: 0.8;
          margin-bottom: 2rem;
        }

        .enter-btn {
          padding: 15px 40px;
          font-size: 1.2rem;
          color: white;
          background: transparent;
          border: 2px solid white;
          cursor: pointer;
          font-family: inherit;
          text-transform: uppercase;
          transition: 0.3s;
          box-shadow: 2px 2px 0px rgba(0,255,255,0.5), -2px -2px 0px rgba(255,0,255,0.5);
        }

        .enter-btn:hover {
          background: white;
          color: black;
          box-shadow: none;
        }

        /* Animations */
        @keyframes turn-on {
          0% {
            transform: scale(1, 0.001) translate3d(0, 0, 0);
            opacity: 1;
            filter: brightness(10);
          }
          20% {
            transform: scale(1, 0.001) translate3d(0, 0, 0);
            filter: brightness(10);
          }
          50% {
            transform: scale(1, 1) translate3d(0, 0, 0);
            filter: brightness(1.5);
          }
          100% {
            transform: scale(1, 1) translate3d(0, 0, 0);
            filter: brightness(1);
            opacity: 1;
          }
        }

        @keyframes noise-dance {
          0% { transform: translate(0,0) }
          10% { transform: translate(-5%,-5%) }
          20% { transform: translate(-10%,5%) }
          30% { transform: translate(5%,-10%) }
          40% { transform: translate(-5%,15%) }
          50% { transform: translate(-10%,5%) }
          60% { transform: translate(15%,0) }
          70% { transform: translate(0,15%) }
          80% { transform: translate(3%,35%) }
          90% { transform: translate(-10%,10%) }
          100% { transform: translate(0,0) }
        }

        @keyframes glitch {
          0% { text-shadow: 2px 2px 0px rgba(0,255,255,0.5), -2px -2px 0px rgba(255,0,255,0.5); }
          2% { text-shadow: -2px 2px 0px rgba(0,255,255,0.5), 2px -2px 0px rgba(255,0,255,0.5); }
          4% { text-shadow: 2px 2px 0px rgba(0,255,255,0.5), -2px -2px 0px rgba(255,0,255,0.5); }
          100% { text-shadow: 2px 2px 0px rgba(0,255,255,0.5), -2px -2px 0px rgba(255,0,255,0.5); }
        }
      `}</style>

      <div className={`tv-screen ${powerOn ? 'power-on' : 'power-off'}`}>
        {/* Layer 1: Animated SVG Static Noise */}
        <div className="static-noise"></div>
        
        {/* Layer 2: CRT Scanline overlay */}
        <div className="scanlines"></div>
        
        {/* Layer 3: Your actual website content */}
        <div className="content">
          <h1>System Ready</h1>
          <p>Welcome to the network.</p>
          <button className="enter-btn">Initialize</button>
        </div>
      </div>
    </div>
  );
};

export default RetroLanding;