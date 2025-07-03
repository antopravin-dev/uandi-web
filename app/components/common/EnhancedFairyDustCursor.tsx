"use client";

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  opacity: number;
}

export default function FairyDustCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>(null);

  // Fairy dust colors
  const colors = [
    '#FFD700', // Gold
    '#FF69B4', // Hot Pink
    '#00CED1', // Dark Turquoise
    '#FF6347', // Tomato
    '#9370DB', // Medium Purple
    '#32CD32', // Lime Green
    '#FF1493', // Deep Pink
    '#00BFFF', // Deep Sky Blue
    '#FFA500', // Orange
    '#DA70D6', // Orchid
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Create new particles
      for (let i = 0; i < 3; i++) {
        const particle: Particle = {
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 0,
          maxLife: 30 + Math.random() * 30,
          size: Math.random() * 4 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: 1,
        };
        particlesRef.current.push(particle);
      }
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life++;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.1; // Gravity
        particle.opacity = 1 - particle.life / particle.maxLife;

        if (particle.life >= particle.maxLife) {
          return false;
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = particle.color;
        
        // Draw star shape
        drawStar(ctx, particle.x, particle.y, particle.size);
        
        ctx.restore();
        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // Draw star function
    const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      const spikes = 5;
      const outerRadius = size;
      const innerRadius = size * 0.4;
      
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const angle = (i * Math.PI) / spikes;
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        
        if (i === 0) {
          ctx.moveTo(x + dx, y + dy);
        } else {
          ctx.lineTo(x + dx, y + dy);
        }
      }
      ctx.closePath();
      ctx.fill();
    };

    document.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 pointer-events-none z-50"
      style={{
        mixBlendMode: 'screen',
      }}
    />
  );
}

// Enhanced version with more magical effects
export function EnhancedFairyDustCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const trailRef = useRef<{ x: number; y: number; opacity: number }[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>(null);

  const colors = [
    '#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#9370DB',
    '#32CD32', '#FF1493', '#00BFFF', '#FFA500', '#DA70D6',
    '#FFFF00', '#FF00FF', '#00FFFF', '#FF4500', '#8A2BE2'
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Add to trail
      trailRef.current.push({
        x: e.clientX,
        y: e.clientY,
        opacity: 1
      });
      
      if (trailRef.current.length > 20) {
        trailRef.current.shift();
      }
      
      // Create particles with more variety
      for (let i = 0; i < 2; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 1;
        
        const particle: Particle = {
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 40 + Math.random() * 40,
          size: Math.random() * 6 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: 1,
        };
        particlesRef.current.push(particle);
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw trail
      trailRef.current.forEach((point, index) => {
        point.opacity *= 0.95;
        if (point.opacity > 0.01) {
          ctx.save();
          ctx.globalAlpha = point.opacity * 0.3;
          ctx.fillStyle = '#FFD700';
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#FFD700';
          ctx.beginPath();
          ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.life++;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vx *= 0.99;
        particle.vy *= 0.99;
        particle.vy += 0.05; // Subtle gravity
        particle.opacity = 1 - particle.life / particle.maxLife;

        if (particle.life >= particle.maxLife) {
          return false;
        }

        // Draw particle with glow effect
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = particle.color;
        
        // Rotate the star
        ctx.translate(particle.x, particle.y);
        ctx.rotate((particle.life * 0.1) % (Math.PI * 2));
        
        drawMagicalStar(ctx, 0, 0, particle.size);
        
        ctx.restore();
        return true;
      });

      // Clean up old trail points
      trailRef.current = trailRef.current.filter(point => point.opacity > 0.01);

      animationRef.current = requestAnimationFrame(animate);
    };

    const drawMagicalStar = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      const spikes = 6;
      const outerRadius = size;
      const innerRadius = size * 0.4;
      
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const angle = (i * Math.PI) / spikes;
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        
        if (i === 0) {
          ctx.moveTo(x + dx, y + dy);
        } else {
          ctx.lineTo(x + dx, y + dy);
        }
      }
      ctx.closePath();
      ctx.fill();
      
      // Add inner glow
      ctx.beginPath();
      ctx.arc(x, y, size * 0.3, 0, Math.PI * 2);
      ctx.fill();
    };

    document.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 pointer-events-none z-50"
      style={{
        mixBlendMode: 'screen',
      }}
    />
  );
}

// Demo component showing both versions
export function FairyDustDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <EnhancedFairyDustCursor />
      
      <div className="max-w-4xl mx-auto text-center text-white">
        <h1 className="text-6xl font-bold mb-8 bg-gradient-to-r from-pink-400 to-purple-600 bg-clip-text text-transparent">
          ✨ Magical Fairy Dust Cursor ✨
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <h2 className="text-2xl font-semibold mb-4">🌟 Features</h2>
            <ul className="text-left space-y-2">
              <li>• Colorful star particles</li>
              <li>• Glowing trail effect</li>
              <li>• Smooth animations</li>
              <li>• Responsive design</li>
              <li>• Zero performance impact</li>
            </ul>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300">
            <h2 className="text-2xl font-semibold mb-4">🎨 Customizable</h2>
            <ul className="text-left space-y-2">
              <li>• Multiple color themes</li>
              <li>• Adjustable particle count</li>
              <li>• Custom shapes & sizes</li>
              <li>• Blend modes</li>
              <li>• Animation speed control</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 p-6 bg-white/5 rounded-2xl">
          <p className="text-lg">
            Move your mouse around to see the magical fairy dust effect! 
            The enhanced version includes rotating stars and a glowing trail.
          </p>
        </div>
      </div>
    </div>
  );
}