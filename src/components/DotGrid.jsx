import { useEffect, useRef } from "react";

function hexToRgb(hex) {
  const clean = String(hex).trim().replace(/^#/, "");
  const full = clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean;
  if (full.length !== 6) return [128, 128, 128];
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n)) return [128, 128, 128];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function DotGrid({
  dotSize = 3,
  gap = 18,
  baseColor = "#2d2d2d",
  activeColor = "#f5f5f5",
  proximity = 130,
  pushStrength = 8,
  opacity = 0.85,
  className = "",
}) {
  const canvasRef = useRef(null);
  const configRef = useRef({ dotSize, gap, baseColor, activeColor, proximity, pushStrength, opacity });
  configRef.current = { dotSize, gap, baseColor, activeColor, proximity, pushStrength, opacity };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let points = [];
    let rafId = 0;

    const buildGrid = () => {
      const { dotSize: size, gap: spacing } = configRef.current;
      const step = Math.max(4, size + spacing);
      const cols = Math.max(1, Math.floor((width + spacing) / step));
      const rows = Math.max(1, Math.floor((height + spacing) / step));
      const offsetX = (width - (cols * step - spacing)) / 2;
      const offsetY = (height - (rows * step - spacing)) / 2;

      points = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const x = offsetX + c * step;
          const y = offsetY + r * step;
          points.push({ bx: x, by: y, ox: 0, oy: 0, energy: 0 });
        }
      }
    };

    const drawFrame = () => {
      const { dotSize: size, baseColor: base, activeColor: active, proximity: radius, pushStrength: push, opacity: alpha } =
        configRef.current;
      const [br, bg, bb] = hexToRgb(base);
      const [ar, ag, ab] = hexToRgb(active);
      const radiusSq = radius * radius;

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = alpha;

      let needsNext = false;

      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];
        let targetOx = 0;
        let targetOy = 0;
        let targetEnergy = 0;

        if (pointer.active && !reducedMotion) {
          const dx = p.bx + size * 0.5 - pointer.x;
          const dy = p.by + size * 0.5 - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / radius;
            const eased = falloff * falloff;
            targetEnergy = eased;
            targetOx = (dx / dist) * push * eased;
            targetOy = (dy / dist) * push * eased;
          }
        }

        if (reducedMotion) {
          p.ox = 0;
          p.oy = 0;
          p.energy = 0;
        } else {
          p.ox += (targetOx - p.ox) * 0.18;
          p.oy += (targetOy - p.oy) * 0.18;
          p.energy += (targetEnergy - p.energy) * 0.16;

          if (
            Math.abs(targetOx - p.ox) > 0.04 ||
            Math.abs(targetOy - p.oy) > 0.04 ||
            Math.abs(targetEnergy - p.energy) > 0.005
          ) {
            needsNext = true;
          }
        }

        const t = Math.min(1, Math.max(0, p.energy));
        const r = Math.round(br + (ar - br) * t);
        const g = Math.round(bg + (ag - bg) * t);
        const b = Math.round(bb + (ab - bb) * t);
        const drawSize = size + t * 1.4;
        const shift = (drawSize - size) * 0.5;

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fillRect(
          Math.round(p.bx + p.ox - shift),
          Math.round(p.by + p.oy - shift),
          Math.round(drawSize),
          Math.round(drawSize),
        );
      }

      if (needsNext) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      drawFrame();
    };

    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height;
      schedule();
    };

    const onPointerOut = (e) => {
      if (!e.relatedTarget) {
        pointer.active = false;
        schedule();
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      schedule();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("blur", onPointerLeave);

    resize();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}
