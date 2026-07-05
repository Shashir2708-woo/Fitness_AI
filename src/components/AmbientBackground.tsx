import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let t = 0;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      t += 0.002;

      // Soft floating red orbs for dark theme ambiance
      const orbs = [
        { x: 0.2, y: 0.3, color: 'rgba(239, 68, 68, 0.08)', size: 350 },
        { x: 0.8, y: 0.7, color: 'rgba(249, 115, 22, 0.06)', size: 400 },
        { x: 0.5, y: 0.5, color: 'rgba(220, 38, 38, 0.05)', size: 450 },
      ];

      for (const orb of orbs) {
        const cx = canvas.width * orb.x + Math.sin(t + orb.x * 10) * 40;
        const cy = canvas.height * orb.y + Math.cos(t + orb.y * 10) * 40;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.size);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - orb.size, cy - orb.size, orb.size * 2, orb.size * 2);
      }

      animationId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
