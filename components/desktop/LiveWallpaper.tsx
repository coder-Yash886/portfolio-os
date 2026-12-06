"use client";

import { useEffect, useRef } from "react";

type Orb = {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  color: string;
};

export function LiveWallpaper() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const orbs: Orb[] = [
      { angle: 0.2, radius: 0.18, speed: 0.22, size: 3.2, color: "#ff5a1f" },
      { angle: 1.4, radius: 0.28, speed: -0.14, size: 2.4, color: "#f6c445" },
      { angle: 2.6, radius: 0.38, speed: 0.1, size: 2, color: "#f4efe6" },
      { angle: 4.1, radius: 0.48, speed: -0.07, size: 1.6, color: "#ff8a5b" },
    ];

    let animId = 0;
    let last = performance.now();

    const draw = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.72;
      const cy = height * 0.46;
      const unit = Math.min(width, height);

      ctx.save();
      ctx.translate(cx, cy);

      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, unit * (0.1 + i * 0.09), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(246, 196, 69, ${0.16 - i * 0.02})`;
        ctx.lineWidth = i === 3 ? 1.4 : 0.7;
        ctx.setLineDash(i % 2 === 0 ? [4, 10] : []);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(-unit * 0.55, 0);
      ctx.lineTo(unit * 0.55, 0);
      ctx.moveTo(0, -unit * 0.55);
      ctx.lineTo(0, unit * 0.55);
      ctx.strokeStyle = "rgba(244, 239, 230, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      if (!motionQuery.matches) {
        for (const orb of orbs) orb.angle += orb.speed * dt;
      }

      for (const orb of orbs) {
        const r = unit * orb.radius;
        const x = Math.cos(orb.angle) * r;
        const y = Math.sin(orb.angle) * r * 0.72;
        ctx.beginPath();
        ctx.arc(x, y, orb.size, 0, Math.PI * 2);
        ctx.fillStyle = orb.color;
        ctx.shadowColor = orb.color;
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ctx.restore();

      if (!motionQuery.matches) animId = requestAnimationFrame(draw);
    };

    draw(performance.now());
    if (!motionQuery.matches) animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="wallpaper-stage absolute inset-0" aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
