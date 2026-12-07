import { useEffect, useRef } from 'react';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  kind: 'star' | 'heart';
  color: string;
}

const COLORS = ['#ffd6e0', '#ffeaa7', '#f0b23a', '#e06c88', '#fff5e6'];

export function SparkleCursor({ motionPaused }: { motionPaused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<SparkleParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    if (motionPaused) return;
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drawStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
        ctx.lineTo(
          Math.cos(angle + Math.PI / 4) * (r * 0.34),
          Math.sin(angle + Math.PI / 4) * (r * 0.34)
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (x: number, y: number, s: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.translate(x, y);
      ctx.scale(s / 12, s / 12);
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(0, 0, -6, -2, -6, 2.5);
      ctx.bezierCurveTo(-6, 6.5, 0, 9.5, 0, 11);
      ctx.bezierCurveTo(0, 9.5, 6, 6.5, 6, 2.5);
      ctx.bezierCurveTo(6, -2, 0, 0, 0, 3);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.015;
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          list.splice(i, 1);
          continue;
        }
        const alpha = (1 - progress) * 0.85;
        const size = p.size * (1 - progress * 0.45);
        if (p.kind === 'heart') {
          drawHeart(p.x, p.y, size, p.color, alpha);
        } else {
          drawStar(p.x, p.y, size, p.color, alpha);
        }
      }
      if (list.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastSpawnRef.current < 32) return;
      lastSpawnRef.current = now;

      particlesRef.current.push({
        x: e.clientX + (Math.random() - 0.5) * 8,
        y: e.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.4 - Math.random() * 0.6,
        size: 5 + Math.random() * 4.5,
        life: 0,
        maxLife: 34 + Math.random() * 14,
        kind: Math.random() > 0.68 ? 'heart' : 'star',
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });

      if (particlesRef.current.length > 38) {
        particlesRef.current.shift();
      }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      particlesRef.current = [];
    };
  }, [motionPaused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 45,
      }}
    />
  );
}
