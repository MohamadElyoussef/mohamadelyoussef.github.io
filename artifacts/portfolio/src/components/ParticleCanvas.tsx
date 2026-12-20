import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  driftX: number;
  driftY: number;
  baseOpacity: number;
  glowing: boolean;
  glowIntensity: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const COUNT = Math.min(160, Math.max(40, Math.round(window.innerWidth / 8)));
    const REPEL_RADIUS = 130;
    const REPEL_STRENGTH = 4.5;
    const GLOW_RADIUS = 100;
    const MAX_SPEED = 6;
    const FRICTION = 0.94;
    const CONNECTION_DIST = 128;

    const resize = () => {
      for (const p of particlesRef.current) {
        p.x *= window.innerWidth / canvas.width;
        p.y *= window.innerHeight / canvas.height;
      }
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (motion.matches) restart();
    };


    const initParticles = () => {
      particlesRef.current = Array.from({ length: COUNT }, () => {
        const angle = Math.random() * Math.PI * 2;
        const drift = 0.24 + Math.random() * 0.26;
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: 0, vy: 0,
          driftX: Math.cos(angle) * drift,
          driftY: Math.sin(angle) * drift,
          radius: Math.random() * 1.5 + 0.6,
          baseOpacity: Math.random() * 0.5 + 0.2,
          glowing: false,
          glowIntensity: 0,
        };
      });
    };


    let pulse: { x: number; y: number; start: number } | null = null;
    const move = (e: PointerEvent) => {
      if (e.isPrimary) mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const clear = () => { mouseRef.current = { x: -9999, y: -9999 }; };
    const release = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") clear();
    };
    const press = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest("a,button,input,textarea,select,dialog")) return;
      move(e);
      pulse = { x: e.clientX, y: e.clientY, start: performance.now() };
      for (const p of particlesRef.current) {
        const dx = p.x - e.clientX, dy = p.y - e.clientY;
        const distance = Math.hypot(dx, dy);
        if (distance >= 190) continue;
        const force = 6 * (1 - distance / 190);
        p.vx += dx / (distance || 1) * force;
        p.vy += dy / (distance || 1) * force;
        p.glowIntensity = 1;
      }
      // Reduced motion keeps the response to a single frame without a ripple.
      if (motion.matches) restart();
    };
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", clear);
    document.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("resize", resize);

    let lastTime = 0;
    const draw = (now: number) => {
      const step = lastTime ? Math.min(3, (now - lastTime) * 0.06) : 1;
      lastTime = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (pulse && !motion.matches) {
        const age = Math.max(0, now - pulse.start) / 520;
        if (age >= 1) pulse = null;
        else {
          ctx.beginPath();
          ctx.arc(pulse.x, pulse.y, 8 + 110 * age, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(147,197,253,${0.6 * (1 - age)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < REPEL_RADIUS && dist > 0) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_STRENGTH;
          const nx = dx / dist;
          const ny = dy / dist;
          p.vx += nx * force * 0.08;
          p.vy += ny * force * 0.08;
        }

        p.vx *= FRICTION ** step;
        p.vy *= FRICTION ** step;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED;
          p.vy = (p.vy / speed) * MAX_SPEED;
        }

        p.x += (p.driftX + p.vx) * step;
        p.y += (p.driftY + p.vy) * step;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const glowDist = dist < GLOW_RADIUS ? dist : GLOW_RADIUS + 1;
        const targetGlow = glowDist < GLOW_RADIUS ? (1 - glowDist / GLOW_RADIUS) : 0;
        p.glowIntensity += (targetGlow - p.glowIntensity) * 0.08;
        p.glowing = p.glowIntensity > 0.01;

        const finalOpacity = p.baseOpacity + p.glowIntensity * 0.6;

        if (p.glowing) {
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * (3 + p.glowIntensity * 4));
          gradient.addColorStop(0, `rgba(147, 197, 253, ${finalOpacity})`);
          gradient.addColorStop(0.3, `rgba(147, 197, 253, ${finalOpacity * 0.6})`);
          gradient.addColorStop(1, "rgba(147, 197, 253, 0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * (3 + p.glowIntensity * 4), 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + p.glowIntensity * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${finalOpacity})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const cx = p.x - q.x;
          const cy = p.y - q.y;
          const cdist = Math.sqrt(cx * cx + cy * cy);
          if (cdist < CONNECTION_DIST) {
            const alpha = (1 - cdist / CONNECTION_DIST) * 0.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(147, 197, 253, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      if (!motion.matches) animRef.current = requestAnimationFrame(draw);
    };

    function restart() {
      cancelAnimationFrame(animRef.current);
      lastTime = 0;
      animRef.current = requestAnimationFrame(draw);
    }
    resize();
    initParticles();
    restart();
    motion.addEventListener("change", restart);

    return () => {
      motion.removeEventListener("change", restart);
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", clear);
      document.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="canvas-bg" ref={canvasRef} />;
}
