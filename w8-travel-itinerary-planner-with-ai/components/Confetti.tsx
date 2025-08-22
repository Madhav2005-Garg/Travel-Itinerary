import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  active: boolean;
  onDone?: () => void;
}

const Confetti: React.FC<ConfettiProps> = ({ active, onDone }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const animationRef = useRef<{
    t: number;
    pieces: Array<{
      x: number;
      y: number;
      r: number;
      c: string;
      vx: number;
      vy: number;
      rot: number;
      vr: number;
    }>;
  } | null>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const colors = ['#0ea5e9', '#f59e0b', '#22c55e', '#ef4444', '#a855f7'];
    const pieces = Array.from({ length: 150 }).map(() => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height,
      r: 4 + Math.random() * 6,
      c: colors[Math.floor(Math.random() * colors.length)],
      vx: -1 + Math.random() * 2,
      vy: 2 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2,
    }));

    animationRef.current = { t: 0, pieces };

    const draw = () => {
      if (!animationRef.current) return;
      
      const { t, pieces } = animationRef.current;
      animationRef.current.t = t + 1;
      
      ctx.clearRect(0, 0, width, height);
      
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        
        // Reset piece when it goes off screen
        if (p.y - 10 > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
        ctx.restore();
      }
      
      // Stop animation after 5 seconds (300 frames at 60fps)
      if (t < 300) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        // Clean up and call onDone
        ctx.clearRect(0, 0, width, height);
        animationRef.current = null;
        if (onDone) {
          setTimeout(onDone, 100); // Small delay to ensure cleanup
        }
      }
    };

    draw();

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      window.removeEventListener('resize', onResize);
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
      }
      animationRef.current = null;
    };
  }, [active, onDone]);

  if (!active) return null;
  
  return (
    <canvas 
      ref={canvasRef} 
      className="confetti-canvas fixed inset-0 pointer-events-none z-50"
      style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh' }}
    />
  );
};

export default Confetti;


