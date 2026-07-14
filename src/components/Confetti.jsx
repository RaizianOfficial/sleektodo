import React, { useEffect, useState } from 'react';

const Confetti = ({ trigger }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (trigger > 0) {
      const colors = ['#FE2E4B', '#4ADE80', '#FB923C', '#3B82F6', '#A855F7', '#EAB308'];
      const newParticles = Array.from({ length: 50 }).map((_, i) => ({
        id: `confetti-${trigger}-${i}-${Date.now()}`,
        x: Math.random() * 100, // Random horizontal position (0% - 100%)
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.3,
        duration: 1.5 + Math.random() * 1.5,
        size: 6 + Math.random() * 8
      }));

      setParticles((prev) => [...prev, ...newParticles]);

      // Cleanup particles after animation runs
      const timer = setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !newParticles.some((np) => np.id === p.id)));
      }, 3500);

      return () => clearTimeout(timer);
    }
  }, [trigger]);

  return (
    <>
      {particles.map((p) => (
        <span
          key={p.id}
          className="confetti-particle"
          style={{
            left: `${p.x}%`,
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
    </>
  );
};

export default Confetti;
