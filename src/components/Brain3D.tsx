import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export default function Brain3D() {
  const [pulseScale, setPulseScale] = useState(1);
  const [rotationY, setRotationY] = useState(0);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; speed: number; size: number }[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Generate background flowing particles
  useEffect(() => {
    const list = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      speed: 0.2 + Math.random() * 0.5,
      size: 1 + Math.random() * 3,
    }));
    setParticles(list);

    let start = Date.now();
    const animate = () => {
      setRotationY((Date.now() - start) * 0.015); // slow auto-rotation simulation
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  const triggerPulse = () => {
    setPulseScale(1.15);
    setTimeout(() => setPulseScale(1), 300);
  };

  return (
    <div 
      className="relative flex flex-col items-center justify-center w-full max-w-md h-[400px] cursor-pointer"
      onClick={triggerPulse}
    >
      {/* Glow Ambient Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.15)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      {/* Floating Particles in Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-orange-500 opacity-40"
            style={{
              left: `${p.x}%`,
              top: `${(p.y + rotationY * p.speed) % 100}%`,
              width: p.size,
              height: p.size,
              boxShadow: '0 0 8px rgba(255,122,0,0.8)',
            }}
          />
        ))}
      </div>

      {/* Animated Brain Structure */}
      <motion.div
        animate={{ scale: pulseScale }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
        className="relative w-72 h-72 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full drop-shadow-[0_0_35px_rgba(255,122,0,0.4)]"
        >
          <defs>
            <linearGradient id="leftBrainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFC200" />
              <stop offset="100%" stopColor="#FF5C00" />
            </linearGradient>
            <linearGradient id="rightBrainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF7A00" />
              <stop offset="100%" stopColor="#9E00FF" />
            </linearGradient>
            <filter id="neonGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* BACKGROUND NEURAL CONNECTIONS */}
          <path
            d="M 120,250 Q 150,150 250,120 Q 350,150 380,250 Q 350,350 250,380 Q 150,350 120,250 Z"
            fill="none"
            stroke="rgba(255, 122, 0, 0.08)"
            strokeWidth="3"
            strokeDasharray="5,5"
          />

          {/* LEFT BRAIN: Biological and Organic */}
          <g transform={`rotate(${Math.sin(rotationY * 0.02) * 2} 250 250)`}>
            {/* Outline Lobes */}
            <path
              d="M 250,100 C 190,100 130,130 110,180 C 90,230 100,290 120,330 C 140,370 180,400 250,400 Z"
              fill="url(#leftBrainGrad)"
              fillOpacity="0.85"
              stroke="#FF7A00"
              strokeWidth="2.5"
            />
            {/* Lobe Grooves / Gyri */}
            <path d="M 170,140 Q 190,180 150,220" fill="none" stroke="#0B0B0B" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
            <path d="M 130,220 Q 180,240 140,300" fill="none" stroke="#0B0B0B" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
            <path d="M 180,270 Q 210,310 170,360" fill="none" stroke="#0B0B0B" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
            <path d="M 210,130 Q 230,200 200,260" fill="none" stroke="#0B0B0B" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
            <path d="M 230,300 Q 250,350 220,390" fill="none" stroke="#0B0B0B" strokeWidth="4" strokeLinecap="round" opacity="0.6" />

            {/* Glowing Synapses Nodes */}
            <circle cx="160" cy="160" r="6" fill="#FFFFFF" filter="url(#neonGlow)" />
            <circle cx="125" cy="250" r="5" fill="#FFFFFF" filter="url(#neonGlow)" />
            <circle cx="190" cy="340" r="7" fill="#FFFFFF" filter="url(#neonGlow)" />
            <circle cx="210" cy="220" r="5" fill="#FFFFFF" filter="url(#neonGlow)" />
          </g>

          {/* RIGHT BRAIN: Digital / AI Circuit */}
          <g transform={`rotate(${Math.cos(rotationY * 0.02) * -2} 250 250)`}>
            {/* Circuit Lobe Shell */}
            <path
              d="M 250,100 C 310,100 370,130 390,180 C 410,230 400,290 380,330 C 360,370 320,400 250,400 Z"
              fill="#161616"
              fillOpacity="0.9"
              stroke="#FF7A00"
              strokeWidth="3.5"
            />
            {/* Electrical Traces (PCB Paths) */}
            <g stroke="#FF7A00" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#neonGlow)">
              <path d="M 250,150 L 320,150 L 350,180" />
              <path d="M 250,220 L 290,220 L 330,260 L 375,260" />
              <path d="M 250,300 L 310,300 L 340,330 L 320,370" />
              <path d="M 280,150 L 300,110 L 340,110" />
              <path d="M 330,260 L 340,210 L 380,210" />
            </g>

            {/* Integrated Circuit Chips / Microprocessors */}
            <rect x="305" y="140" width="30" height="20" rx="3" fill="#0B0B0B" stroke="#FF7A00" strokeWidth="1.5" />
            <line x1="312" y1="135" x2="312" y2="140" stroke="#FF7A00" strokeWidth="1.5" />
            <line x1="320" y1="135" x2="320" y2="140" stroke="#FF7A00" strokeWidth="1.5" />
            <line x1="328" y1="135" x2="328" y2="140" stroke="#FF7A00" strokeWidth="1.5" />
            <line x1="312" y1="160" x2="312" y2="165" stroke="#FF7A00" strokeWidth="1.5" />
            <line x1="320" y1="160" x2="320" y2="165" stroke="#FF7A00" strokeWidth="1.5" />
            <line x1="328" y1="160" x2="328" y2="165" stroke="#FF7A00" strokeWidth="1.5" />

            <rect x="325" y="245" width="25" height="25" rx="3" fill="#0B0B0B" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Glowing Circuit Node Terminals */}
            <circle cx="350" cy="180" r="5" fill="#FF7A00" />
            <circle cx="375" cy="260" r="5" fill="#FFFFFF" filter="url(#neonGlow)" />
            <circle cx="320" cy="370" r="6" fill="#FF7A00" />
            <circle cx="340" cy="110" r="4" fill="#FF7A00" />
            <circle cx="380" cy="210" r="4" fill="#FFFFFF" />
          </g>

          {/* CENTRAL SYNERGY ENERGY SPINE */}
          <line
            x1="250"
            y1="90"
            x2="250"
            y2="410"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
            filter="url(#neonGlow)"
          />
          {/* Energy Core Pulse */}
          <circle cx="250" cy="250" r="10" fill="#FF7A00" filter="url(#neonGlow)" />
          <circle cx="250" cy="250" r="4" fill="#FFFFFF" />
        </svg>
      </motion.div>

      {/* Floating indicators around */}
      <div className="absolute top-10 left-5 flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full border border-orange-500/30 backdrop-blur-md">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
        </span>
        <span className="text-[10px] text-orange-400 tracking-wider font-mono">ORGANIC CORE</span>
      </div>

      <div className="absolute bottom-10 right-5 flex items-center gap-2 bg-black/60 px-3 py-1.5 rounded-full border border-orange-500/30 backdrop-blur-md">
        <span className="text-[10px] text-orange-400 tracking-wider font-mono">COGNITIVE ENGINE v3.5</span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
        </span>
      </div>
    </div>
  );
}
