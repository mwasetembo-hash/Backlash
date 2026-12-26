import { useEffect, useRef, useCallback } from 'react';
import type { Stock } from '../data/marketData';

interface Particle {
  x: number;
  y: number;
  t: number;
  speed: number;
  color: string;
  alpha: number;
  cp1x: number;
  cp1y: number;
  cp2x: number;
  cp2y: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface FlowCanvasProps {
  stocks: Stock[];
  bullCount: number;
  bearCount: number;
}

function cubicBezier(t: number, p0: number, p1: number, p2: number, p3: number) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

export default function FlowCanvas({ stocks, bullCount, bearCount }: FlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const lastSpawnRef = useRef<number>(0);
  const stocksRef = useRef(stocks);
  const bullCountRef = useRef(bullCount);
  const bearCountRef = useRef(bearCount);
  stocksRef.current = stocks;
  bullCountRef.current = bullCount;
  bearCountRef.current = bearCount;

  const buildEndpoints = useCallback((width: number, height: number) => {
    const currentStocks = stocksRef.current;
    const count = Math.min(currentStocks.length, 32);
    const marginTop = 40;
    const marginBottom = 40;
    const usable = height - marginTop - marginBottom;
    return Array.from({ length: count }, (_, i) => ({
      x: width - 10,
      y: marginTop + (usable / (count - 1)) * i,
      stock: currentStocks[i],
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    function spawnParticle() {
      const w = canvas!.width;
      const h = canvas!.height;
      const srcX = w * 0.18;
      const srcY = h / 2 + (Math.random() - 0.5) * h * 0.6;
      const endpoints = buildEndpoints(w, h);
      const ep = endpoints[Math.floor(Math.random() * endpoints.length)];
      const stock = ep.stock;
      const isBull = stock.change > 0;
      const color = isBull ? '#00e676' : '#f44336';

      const cp1x = srcX + (ep.x - srcX) * 0.3;
      const cp1y = srcY;
      const cp2x = srcX + (ep.x - srcX) * 0.7;
      const cp2y = ep.y;

      particlesRef.current.push({
        x: srcX, y: srcY, t: 0,
        speed: 0.004 + Math.random() * 0.004,
        color,
        alpha: 0.5 + Math.random() * 0.4,
        cp1x, cp1y, cp2x, cp2y,
        startX: srcX, startY: srcY,
        endX: ep.x, endY: ep.y,
      });
    }

    function drawBackground(w: number, h: number) {
      ctx!.fillStyle = '#060b18';
      ctx!.fillRect(0, 0, w, h);

      // vertical axis line
      const axisX = canvas!.width * 0.18;
      ctx!.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      ctx!.moveTo(axisX, 0);
      ctx!.lineTo(axisX, h);
      ctx!.stroke();

      // NSE circle
      const cx = canvas!.width * 0.08;
      const cy = h / 2;
      const r = Math.min(50, h * 0.1);

      const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, 'rgba(14, 42, 90, 0.9)');
      grad.addColorStop(1, 'rgba(10, 20, 50, 0.6)');
      ctx!.beginPath();
      ctx!.arc(cx, cy, r, 0, Math.PI * 2);
      ctx!.fillStyle = grad;
      ctx!.fill();
      ctx!.strokeStyle = 'rgba(66, 165, 245, 0.5)';
      ctx!.lineWidth = 1.5;
      ctx!.stroke();

      ctx!.fillStyle = '#90caf9';
      ctx!.font = `bold ${Math.min(13, r * 0.28)}px monospace`;
      ctx!.textAlign = 'center';
      ctx!.fillText('NSE', cx, cy - 6);
      ctx!.font = `${Math.min(9, r * 0.19)}px monospace`;
      ctx!.fillStyle = '#78909c';
      ctx!.fillText('MARKET', cx, cy + 6);
      ctx!.font = `bold ${Math.min(9, r * 0.19)}px monospace`;
      ctx!.fillStyle = '#546e7a';
      ctx!.fillText(`${stocksRef.current.length} INSTRUMENTS`, cx, cy + 18);

      // bull/bear labels near axis
      ctx!.textAlign = 'left';
      ctx!.font = 'bold 11px monospace';
      ctx!.fillStyle = '#00e676';
      ctx!.fillText(`▲ ${bullCountRef.current} buy`, axisX + 6, h * 0.3);
      ctx!.fillStyle = '#f44336';
      ctx!.fillText(`▼ ${bearCountRef.current} sell`, axisX + 6, h * 0.3 + 18);
    }

    function drawStaticLines(w: number, h: number) {
      const endpoints = buildEndpoints(w, h);
      const srcX = w * 0.18;

      endpoints.forEach(ep => {
        const isBull = ep.stock.change > 0;
        const alpha = Math.abs(ep.stock.change) / 10;
        ctx!.strokeStyle = isBull
          ? `rgba(0, 230, 118, ${alpha * 0.15})`
          : `rgba(244, 67, 54, ${alpha * 0.15})`;
        ctx!.lineWidth = 0.5;
        ctx!.beginPath();
        ctx!.moveTo(srcX, h / 2 + (Math.random() - 0.5) * h * 0.3);
        const cp1x = srcX + (ep.x - srcX) * 0.4;
        const cp2x = srcX + (ep.x - srcX) * 0.7;
        ctx!.bezierCurveTo(cp1x, h / 2, cp2x, ep.y, ep.x, ep.y);
        ctx!.stroke();
      });
    }

    function animate(now: number) {
      const w = canvas!.width;
      const h = canvas!.height;

      ctx!.clearRect(0, 0, w, h);
      drawBackground(w, h);
      drawStaticLines(w, h);

      // spawn particles
      if (now - lastSpawnRef.current > 60 && particlesRef.current.length < 120) {
        const batch = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < batch; i++) spawnParticle();
        lastSpawnRef.current = now;
      }

      // update & draw particles
      particlesRef.current = particlesRef.current.filter(p => p.t <= 1);
      for (const p of particlesRef.current) {
        p.t += p.speed;
        const t = Math.min(p.t, 1);
        p.x = cubicBezier(t, p.startX, p.cp1x, p.cp2x, p.endX);
        p.y = cubicBezier(t, p.startY, p.cp1y, p.cp2y, p.endY);

        const fade = t < 0.1 ? t / 0.1 : t > 0.85 ? (1 - t) / 0.15 : 1;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx!.fillStyle = p.color;
        ctx!.globalAlpha = p.alpha * fade;
        ctx!.fill();
        ctx!.globalAlpha = 1;
      }

      // draw endpoints (stock dots)
      const endpoints = buildEndpoints(w, h);
      endpoints.forEach(ep => {
        const isBull = ep.stock.change > 0;
        ctx!.beginPath();
        ctx!.arc(ep.x, ep.y, 3, 0, Math.PI * 2);
        ctx!.fillStyle = isBull ? '#00e676' : '#f44336';
        ctx!.globalAlpha = 0.7;
        ctx!.fill();
        ctx!.globalAlpha = 1;
      });

      rafRef.current = requestAnimationFrame(animate);
    }

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [buildEndpoints]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
