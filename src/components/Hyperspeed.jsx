import { useEffect, useRef } from 'react';
import './Hyperspeed.css';

const COLORS = [
  [0, 240, 255],
  [59, 130, 246],
  [168, 85, 247],
  [139, 92, 246]
];

const randomBetween = (min, max) => Math.random() * (max - min) + min;

function makeParticle(width, height) {
  const angle = Math.random() * Math.PI * 2;
  const speed = randomBetween(0.08, 0.28);

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    size: randomBetween(1, 3.5),
    opacity: randomBetween(0.2, 0.9),
    phase: Math.random() * Math.PI * 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)]
  };
}

export default function Hyperspeed() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const context = canvas.getContext('2d');
    const pointer = { x: 0, y: 0, active: false };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 1;
    let height = 1;
    let particles = [];
    let frameId;
    let lastTime = performance.now();

    const resize = () => {
      const bounds = container.getBoundingClientRect();
      const nextWidth = Math.max(1, bounds.width);
      const nextHeight = Math.max(1, bounds.height);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.max(70, Math.min(190, Math.round((width * height) / 7800)));
      particles = Array.from({ length: particleCount }, () => makeParticle(width, height));
    };

    const onPointerMove = (event) => {
      const bounds = container.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const draw = (now) => {
      const delta = Math.min(2.2, (now - lastTime) / 16.67);
      lastTime = now;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      particles.forEach((particle, index) => {
        if (!reducedMotion.matches) {
          const turbulence = now * 0.00035 + particle.phase;
          particle.vx += Math.cos(turbulence + index * 0.17) * 0.0025 * delta;
          particle.vy += Math.sin(turbulence * 1.13 + index * 0.11) * 0.0025 * delta;

          const centerX = width * 0.5;
          const centerY = height * 0.5;
          particle.vx += (particle.x - centerX) * 0.0000008 * delta;
          particle.vy += (particle.y - centerY) * 0.0000008 * delta;

          if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distanceSquared = dx * dx + dy * dy;
            const radius = 130;
            if (distanceSquared < radius * radius && distanceSquared > 0.1) {
              const distance = Math.sqrt(distanceSquared);
              const force = (1 - distance / radius) * 0.045 * delta;
              particle.vx += (dx / distance) * force;
              particle.vy += (dy / distance) * force;
            }
          }

          const velocity = Math.hypot(particle.vx, particle.vy);
          if (velocity > 0.65) {
            particle.vx = (particle.vx / velocity) * 0.65;
            particle.vy = (particle.vy / velocity) * 0.65;
          }

          particle.vx *= 0.998;
          particle.vy *= 0.998;
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;

          if (particle.x < -12) particle.x = width + 12;
          if (particle.x > width + 12) particle.x = -12;
          if (particle.y < -12) particle.y = height + 12;
          if (particle.y > height + 12) particle.y = -12;
        }

        const hoverDistance = pointer.active
          ? Math.hypot(particle.x - pointer.x, particle.y - pointer.y)
          : Infinity;
        const hoverScale = hoverDistance < 130 ? 1 + (1 - hoverDistance / 130) * 0.55 : 1;
        const radius = particle.size * hoverScale;
        const [red, green, blue] = particle.color;
        const glow = context.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          radius * 4
        );

        glow.addColorStop(0, `rgba(255, 255, 255, ${particle.opacity})`);
        glow.addColorStop(0.18, `rgba(${red}, ${green}, ${blue}, ${particle.opacity})`);
        glow.addColorStop(1, `rgba(${red}, ${green}, ${blue}, 0)`);
        context.fillStyle = glow;
        context.beginPath();
        context.arc(particle.x, particle.y, radius * 4, 0, Math.PI * 2);
        context.fill();
      });

      context.globalCompositeOperation = 'source-over';
      frameId = window.requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    resize();
    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="hyperspeed-canvas" ref={containerRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
