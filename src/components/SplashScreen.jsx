import React, { useEffect, useState } from 'react';

const SplashScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulate loading progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 60);

    // Trigger fade-out at 1.5 seconds, unmount at 1.9 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1500);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 1900);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
      <div className="splash-content">
        {/* Glowing App Logo Card */}
        <div className="splash-logo-container">
          <svg 
            viewBox="0 0 24 24" 
            width="42" 
            height="42" 
            stroke="url(#splash-grad)" 
            strokeWidth="2.8" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="splash-logo"
          >
            <defs>
              <linearGradient id="splash-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FE2E4B" />
                <stop offset="100%" stopColor="#FF6B4A" />
              </linearGradient>
            </defs>
            <polyline points="9 11 12 14 22 4"></polyline>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
          </svg>
        </div>

        {/* App Branding */}
        <h1 className="splash-title">SleekToDo</h1>
        <p className="splash-subtitle">organize. focus. achieve.</p>

        {/* Loading progress bar indicator */}
        <div className="splash-progress-bar">
          <div className="splash-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
