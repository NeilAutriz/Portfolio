'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Node = { x: number; y: number; vx: number; vy: number; r: number; hue: number };

const LINK_DISTANCE = 140;
const MOUSE_RADIUS = 190;

/**
 * Lightweight canvas "neural network": drifting nodes that link up when close,
 * and reach toward the cursor. Pauses when off-screen; static if reduced motion.
 */
export default function NeuralBackground({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let frame = 0;
    let running = false;

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      if (Math.abs(rect.width - width) < 2 && nodes.length) {
        height = rect.height;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return;
      }
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(28, Math.min(95, Math.floor((width * height) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.5 + 0.6,
        hue: Math.random() < 0.7 ? 26 : 350,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = document.documentElement.classList.contains('dark');
      const nodeL = dark ? '76%' : '50%';
      const linkL = dark ? '70%' : '48%';
      const linkA = dark ? 0.16 : 0.22;
      const mouseRGB = dark ? '253, 186, 116' : '234, 88, 12';

      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          if (dx * dx + dy * dy < MOUSE_RADIUS * MOUSE_RADIUS) {
            n.x += dx * 0.0025;
            n.y += dy * 0.0025;
          }
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DISTANCE * LINK_DISTANCE) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DISTANCE) * linkA;
            ctx.strokeStyle = `hsla(${a.hue}, 90%, ${linkL}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const mdx = mouse.x - a.x;
        const mdy = mouse.y - a.y;
        const md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < MOUSE_RADIUS) {
          ctx.strokeStyle = `rgba(${mouseRGB}, ${(1 - md / MOUSE_RADIUS) * 0.4})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `hsla(${n.hue}, 95%, ${nodeL}, 0.85)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    seed();
    draw();

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      seed();
      if (!running) draw();
    });
    ro.observe(canvas);

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={cn('absolute inset-0 h-full w-full', className)} />;
}
