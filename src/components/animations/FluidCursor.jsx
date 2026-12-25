import { useEffect, useRef, useState } from 'react';

const canRun = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FluidCursor = () => {
  const canvasRef = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!canRun()) return;
    let stop;
    let cancelled = false;

    // The effect is only downloaded once a real mouse is used.
    const start = () => {
      import('../../hooks/use-FluidCursor').then(({ fluidCursor }) => {
        if (!cancelled && canvasRef.current) stop = fluidCursor(canvasRef.current);
      });
    };
    // The About cards have their own glow, so the cursor effect steps aside there.
    const handleOver = (e) => setHidden(Boolean(e.target.closest?.('#about')));

    window.addEventListener('mousemove', start, { once: true, passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener('mousemove', start);
      document.removeEventListener('mouseover', handleOver);
      stop?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[99999] h-screen w-screen transition-[opacity,visibility] duration-400 ${
        hidden ? 'invisible opacity-0' : 'opacity-100'
      }`}
    />
  );
};

export default FluidCursor;
