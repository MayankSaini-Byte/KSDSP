import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

function cbz(t, a, b, c, d) {
  const m = 1 - t;
  return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d;
}

export default function CricketBallTransition() {
  const location = useLocation();
  const prevLocation = useRef(location.pathname);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (location.pathname === prevLocation.current) return;

    // Determine direction based on simple route index comparison
    const routes = ['/', '/about', '/journey', '/skills', '/projects', '/certifications', '/contact'];
    const fromIdx = routes.indexOf(prevLocation.current);
    const toIdx = routes.indexOf(location.pathname);
    const isForward = toIdx > fromIdx;

    prevLocation.current = location.pathname;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:99999;pointer-events:none;';
    document.body.appendChild(canvas);
    
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    
    const p0 = isForward ? { x: -60, y: H * 0.85 } : { x: W + 60, y: H * 0.85 };
    const p1 = isForward ? { x: W * 0.25, y: H * -0.2 } : { x: W * 0.75, y: H * -0.2 };
    const p2 = isForward ? { x: W * 0.75, y: H * -0.15 } : { x: W * 0.25, y: H * -0.15 };
    const p3 = isForward ? { x: W + 60, y: H * 0.85 } : { x: -60, y: H * 0.85 };
    
    const BALL_DURATION = 800;
    let start = null;
    const hist = [];

    function drawBall(x, y, angle) {
      const r = 22;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      ctx.beginPath();
      ctx.arc(4, 6, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fill();
      
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      const g = ctx.createRadialGradient(-8, -8, 2, 0, 0, r);
      g.addColorStop(0, '#ee2222');
      g.addColorStop(0.4, '#cc1111');
      g.addColorStop(1, '#7a0000');
      ctx.fillStyle = g;
      ctx.fill();
      
      ctx.strokeStyle = 'rgba(255,240,200,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r, Math.PI * 0.1, Math.PI * 0.9);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(0, 0, r, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.5, -Math.PI / 2, Math.PI / 2);
      ctx.strokeStyle = 'rgba(255,240,200,0.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      
      ctx.beginPath();
      ctx.arc(-7, -7, 7, 0, Math.PI * 2);
      const sh = ctx.createRadialGradient(-7, -7, 0, -7, -7, 7);
      sh.addColorStop(0, 'rgba(255,255,255,0.5)');
      sh.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sh;
      ctx.fill();
      ctx.restore();
    }

    function drawWicket(progress) {
      const alpha = Math.sin(progress * Math.PI) * 0.07;
      if (alpha < 0.01) return;
      const cx = W / 2, cy = H / 2;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#1A1A1A';
      ctx.lineWidth = 3;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 18, cy - 90);
        ctx.lineTo(cx + i * 18, cy + 20);
        ctx.stroke();
      }
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy - 90);
      ctx.lineTo(cx, cy - 94);
      ctx.lineTo(cx + 18, cy - 90);
      ctx.stroke();
      ctx.restore();
    }

    function frame(ts) {
      if (!start) start = ts;
      const raw = Math.min((ts - start) / BALL_DURATION, 1);
      const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      
      ctx.clearRect(0, 0, W, H);
      const x = cbz(t, p0.x, p1.x, p2.x, p3.x);
      const y = cbz(t, p0.y, p1.y, p2.y, p3.y);
      const angle = t * Math.PI * 6 * (isForward ? 1 : -1);
      
      hist.push({ x, y });
      if (hist.length > 12) hist.shift();
      
      hist.forEach((h, i) => {
        const tf = i / hist.length;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 22 * (0.4 + tf * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,20,20,${tf * 0.15})`;
        ctx.fill();
      });
      
      drawWicket(raw);
      drawBall(x, y, angle);
      
      if (raw < 1) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, W, H);
        if (document.body.contains(canvas)) {
          document.body.removeChild(canvas);
        }
      }
    }
    
    requestAnimationFrame(frame);
    window.scrollTo(0, 0);

  }, [location.pathname]);

  return null;
}
