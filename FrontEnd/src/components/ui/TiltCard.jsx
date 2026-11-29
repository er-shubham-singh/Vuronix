import React, { useRef, useState } from 'react';

export default function TiltCard({
  children,
  className = '',
  intensity = 8,
  glare = true
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
  );
  const [glareState, setGlareState] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const halfWidth = rect.width / 2;
    const halfHeight = rect.height / 2;
    const rotateX = ((y - halfHeight) / halfHeight) * -intensity;
    const rotateY = ((x - halfWidth) / halfWidth) * intensity;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`
    );

    if (glare) {
      setGlareState({
        x: (x / rect.width) * 100,
        y: (y / rect.height) * 100,
        opacity: 0.18
      });
    }
  };

  const handleMouseLeave = () => {
    setTransformStyle(
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
    );
    setGlareState((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.22s cubic-bezier(0.2, 0, 0, 1)'
      }}
      className={`relative min-w-0 overflow-hidden preserve-3d will-change-transform ${className}`}
    >
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            opacity: glareState.opacity,
            background: `radial-gradient(circle at ${glareState.x}% ${glareState.y}%, rgba(255, 255, 255, 0.85) 0%, rgba(99, 102, 241, 0.22) 40%, transparent 80%)`
          }}
        />
      )}
      {children}
    </div>
  );
}
