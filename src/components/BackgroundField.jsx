import { useEffect, useRef } from 'react';

export default function BackgroundField({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(42, Math.max(18, Math.floor(width / 38)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.6 + 0.7,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const dotColor = isDark ? 'rgba(96, 165, 250, 0.38)' : 'rgba(59, 130, 246, 0.28)';
      const lineBase = isDark ? [139, 92, 246] : [59, 130, 246];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!motionReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * (isDark ? 0.14 : 0.1);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!motionReduced) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-100 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_55%,transparent_100%)]" />

      {/* Top atmospheric glow orbs */}
      <div className="absolute -top-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-[120px]" />
      <div className="absolute top-24 right-1/5 h-[24rem] w-[24rem] rounded-full bg-violet-500/10 dark:bg-violet-600/15 blur-[120px]" />
      <div className="absolute bottom-0 left-1/2 h-[20rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-[130px]" />

      {/* Animated particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
