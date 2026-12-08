import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop devices with a fine pointer and no reduced-motion preference
    const pointerQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };
    updateEnabled();

    pointerQuery.addEventListener('change', updateEnabled);
    motionQuery.addEventListener('change', updateEnabled);

    return () => {
      pointerQuery.removeEventListener('change', updateEnabled);
      motionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]')
      );
      setHovering(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, visible]);

  if (!enabled || !visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {/* Soft ambient radial spotlight */}
      <div
        className="fixed h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.06] dark:bg-blue-500/[0.08] blur-3xl transition-transform duration-150 ease-out"
        style={{ left: pos.x, top: pos.y }}
      />
      {/* Precision outer ring */}
      <div
        className={`fixed -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150 ease-out ${
          hovering
            ? 'h-10 w-10 border-cyan-400/70 bg-cyan-400/10'
            : 'h-6 w-6 border-blue-400/40'
        }`}
        style={{ left: pos.x, top: pos.y }}
      />
    </div>
  );
}
