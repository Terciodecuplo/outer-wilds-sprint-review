import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type Star = { x: number; y: number; r: number; layer: number; twinkle: number };

const LAYERS = [
  { count: 90, speed: 2, alpha: 0.55 },
  { count: 55, speed: 5, alpha: 0.8 },
  { count: 28, speed: 9, alpha: 1 },
];

export function Starfield({ visibility }: { visibility: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const visibilityRef = useRef(visibility);
  const reducedMotion = useReducedMotion();

  visibilityRef.current = visibility;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function seedStars() {
      const stars: Star[] = [];
      LAYERS.forEach((layer, layerIndex) => {
        for (let i = 0; i < layer.count; i++) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.5 + Math.random() * (layerIndex + 1) * 0.6,
            layer: layerIndex,
            twinkle: Math.random() * Math.PI * 2,
          });
        }
      });
      starsRef.current = stars;
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    }

    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    let raf = 0;

    function draw() {
      const v = visibilityRef.current;
      ctx!.clearRect(0, 0, width, height);
      if (v > 0.01) {
        frame += reducedMotion ? 0 : 1;
        const t = frame / 60;
        for (const star of starsRef.current) {
          const layer = LAYERS[star.layer];
          const drift = reducedMotion ? 0 : (t * layer.speed) % (height + 20);
          const y = (star.y + drift) % (height + 20);
          const twinkle = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(t * 1.5 + star.twinkle);
          ctx!.globalAlpha = v * layer.alpha * twinkle;
          ctx!.fillStyle = '#f3efe6';
          ctx!.beginPath();
          ctx!.arc(star.x, y, star.r, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" style={{ position: 'absolute', inset: 0, display: 'block' }} />;
}
