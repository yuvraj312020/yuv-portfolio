import { useEffect, useRef } from 'react';

/**
 * Interactive 3D-projected Neural Lattice & Orbital Computation Sphere.
 * Lightweight HTML5 Canvas implementation with mouse parallax & synaptic pulses.
 */
export default function NeuralSphereCanvas({ isDark }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Fibonacci sphere distribution for balanced 3D neural nodes
    const nodeCount = 56;
    const nodes = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      nodes.push({
        ox: Math.cos(theta) * radiusAtY,
        oy: y,
        oz: Math.sin(theta) * radiusAtY,
        pulseOffset: Math.random() * Math.PI * 2,
        hue: i % 3 === 0 ? 'cyan' : i % 2 === 0 ? 'violet' : 'blue',
      });
    }

    // Connect nearby neighbors on the unit sphere
    const edges = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodes[i].ox - nodes[j].ox;
        const dy = nodes[i].oy - nodes[j].oy;
        const dz = nodes[i].oz - nodes[j].oz;
        const dist = Math.hypot(dx, dy, dz);
        if (dist < 0.68) {
          edges.push([i, j, dist]);
        }
      }
    }

    let angleY = 0;
    let angleX = 0.25;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const sphereRadius = Math.min(width, height) * 0.34;

      if (!reducedMotion) {
        angleY += 0.0042;
      }

      if (pointerRef.current.active) {
        targetTiltY += (pointerRef.current.x * 0.45 - targetTiltY) * 0.06;
        targetTiltX += (pointerRef.current.y * 0.35 - targetTiltX) * 0.06;
      } else {
        targetTiltY *= 0.96;
        targetTiltX *= 0.96;
      }

      const rotY = angleY + targetTiltY;
      const rotX = angleX + targetTiltX;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Subtle orbital rings around the sphere
      ctx.save();
      ctx.translate(cx, cy);
      for (let r = 0; r < 2; r++) {
        ctx.save();
        ctx.rotate((r === 0 ? 0.42 : -0.58) + targetTiltY * 0.2);
        ctx.scale(1, 0.34);
        ctx.beginPath();
        ctx.arc(0, 0, sphereRadius * (1.28 + r * 0.14), 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? r === 0
            ? 'rgba(59, 130, 246, 0.24)'
            : 'rgba(6, 182, 212, 0.2)'
          : r === 0
            ? 'rgba(59, 130, 246, 0.2)'
            : 'rgba(139, 92, 246, 0.18)';
        ctx.lineWidth = 1.1;
        ctx.setLineDash([5, 7]);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Project 3D nodes
      const projected = nodes.map((n) => {
        // Rotate around Y
        const x1 = n.ox * cosY - n.oz * sinY;
        const z1 = n.oz * cosY + n.ox * sinY;
        // Rotate around X
        const y2 = n.oy * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.oy * sinX;

        const perspective = 2.6 / (2.6 - z2);
        return {
          x: cx + x1 * sphereRadius * perspective,
          y: cy + y2 * sphereRadius * perspective,
          z: z2,
          scale: perspective,
          hue: n.hue,
          pulseOffset: n.pulseOffset,
        };
      });

      // Draw edges
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgDepth = (a.z + b.z) * 0.5;
        const depthAlpha = Math.max(0.06, Math.min(0.5, (avgDepth + 1) * 0.22));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isDark
          ? `rgba(99, 102, 241, ${depthAlpha})`
          : `rgba(59, 130, 246, ${depthAlpha * 0.85})`;
        ctx.lineWidth = avgDepth > 0.2 ? 1.15 : 0.7;
        ctx.stroke();
      }

      // Draw core inner glow
      const coreGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, sphereRadius * 0.72);
      coreGrad.addColorStop(0, isDark ? 'rgba(6, 182, 212, 0.2)' : 'rgba(59, 130, 246, 0.14)');
      coreGrad.addColorStop(0.5, isDark ? 'rgba(139, 92, 246, 0.08)' : 'rgba(139, 92, 246, 0.06)');
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 0.75, 0, Math.PI * 2);
      ctx.fill();

      // Depth-sort nodes back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      const t = time * 0.002;

      for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];
        const depthAlpha = Math.max(0.2, Math.min(1, (p.z + 1.1) * 0.48));
        const pulse = reducedMotion ? 1 : 0.85 + 0.3 * Math.sin(t + p.pulseOffset);
        const radius = (1.8 + Math.max(0, p.z + 0.6) * 1.4) * p.scale * 0.78 * pulse;

        const colorMap = {
          blue: `rgba(59, 130, 246, ${depthAlpha})`,
          violet: `rgba(139, 92, 246, ${depthAlpha})`,
          cyan: `rgba(6, 182, 212, ${depthAlpha})`,
        };

        if (p.z > 0.35) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 2.3, 0, Math.PI * 2);
          ctx.fillStyle =
            p.hue === 'cyan'
              ? `rgba(6, 182, 212, ${depthAlpha * 0.18})`
              : `rgba(59, 130, 246, ${depthAlpha * 0.16})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = colorMap[p.hue];
        ctx.fill();
      }

      if (!reducedMotion) {
        frameId = requestAnimationFrame(render);
      }
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [isDark]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative flex h-[320px] w-full items-center justify-center sm:h-[390px] lg:h-[440px]"
      aria-label="Interactive 3D neural network visualization"
    >
      {/* Floating HUD Labels */}
      <div className="pointer-events-none absolute left-3 top-5 rounded-xl px-3 py-1.5 glass-panel sm:left-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
            NEURAL_CORE :: VIT_CHN
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-5 right-3 rounded-xl px-3 py-1.5 glass-panel sm:right-6">
        <span className="font-mono text-[11px] text-blue-600 dark:text-cyan-300">
          AI × ROBOTICS × CODE
        </span>
      </div>

      <canvas ref={canvasRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
