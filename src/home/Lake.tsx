import { useEffect, useRef, type RefObject } from "react";

type Drop = { x: number; y: number; time: number; strength: number };

export default function Lake({
  image,
  paused,
}: {
  image: RefObject<HTMLImageElement | null>;
  paused: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const photo = image.current;
    const ctx = surface?.getContext("2d");
    if (paused || !surface || !photo || !ctx) return;

    let frame = 0;
    const drops: Drop[] = [];
    const stop = () => {
      cancelAnimationFrame(frame);
      surface.width = 0;
      drops.length = 0;
    };

    const reset = () => {
      stop();
      if (document.hidden || !photo.complete || !photo.naturalWidth) return;
      const { naturalWidth: w, naturalHeight: h } = photo;
      surface.width = w;
      surface.height = h;
      // Both crops have an open channel below the island. Feather its edge
      // before reaching either bank, the island or the bottom of the lake.
      const top = Math.ceil(h * (w < h ? 0.64 : w / h > 2 ? 0.66 : 0.625));
      const depth = Math.floor(h * 0.81) - top;
      const left = Math.round(w * 0.16);
      const width = w - 2 * left;
      const step = Math.ceil(h / 1200);
      const radius = (50 * depth) / h;
      const center = (100 * top) / h + radius;
      surface.style.maskImage = `radial-gradient(ellipse 34% ${radius}% at 50% ${center}%, black 20%, transparent)`;
      const water = ctx.createPattern(photo, "no-repeat");
      const scale = h / 1000;
      let last = 0;
      const render = (now: number) => {
        frame = requestAnimationFrame(render);
        if (now - last < 32) return;
        last = now;
        const t = now / 1000;
        // Two crossing swells, with shorter wavelengths in the distance.
        for (let y = top; y < top + depth; y += step) {
          const z = (y - top) / depth;
          const phase = Math.log1p(3 * z) * 26;
          const a = Math.sin(phase - 1.7 * t + Math.sin(0.7 * t + 4 * z));
          const b = Math.sin(phase * 2.37 + 2.1 * t);
          const dx = (2.6 * a + b) * scale;
          const dy = (0.55 * a - 0.25 * b) * scale;
          ctx.drawImage(photo, left + dx, y + dy, width, step, left, y, width, step);
        }
        if (!water || !drops.length) return;
        // Refract the original reflection through each spreading crest.
        ctx.strokeStyle = water;
        for (const drop of drops) {
          const age = (now - drop.time) / 1600;
          if (age <= 0 || age >= 1) continue;
          ctx.globalAlpha = drop.strength * (1 - age) ** 2;
          for (let i = 0; i < 4; i++) {
            const r = (age * 180 - i * 10) * scale;
            if (r <= 0) break;
            const shift = (i % 2 ? 3 : -3) * scale;
            ctx.setTransform(1, 0, 0, 1, 0, shift);
            ctx.lineWidth = (3 - i * 0.5) * scale;
            ctx.beginPath();
            ctx.ellipse(drop.x, drop.y - shift, r, r * 0.28, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.resetTransform();
        ctx.globalAlpha = 1;
        if (now - drops[0].time >= 1600) drops.shift();
      };
      frame = requestAnimationFrame(render);
    };

    const disturb = (event: PointerEvent) => {
      const time = performance.now();
      const tap = event.type === "pointerdown";
      if (!surface.width || (!tap && time - (drops.at(-1)?.time ?? -500) < 300)) return;
      const rect = surface.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (y < 0.62 || y > 0.81 || x < 0.16 || x > 0.84) return;
      drops.push({ x: x * surface.width, y: y * surface.height, time, strength: tap ? 1 : 0.55 });
      if (drops.length > 4) drops.shift();
    };
    reset();
    photo.addEventListener("load", reset);
    document.addEventListener("visibilitychange", reset);
    window.addEventListener("pointermove", disturb, { passive: true });
    window.addEventListener("pointerdown", disturb, { passive: true });
    return () => {
      stop();
      photo.removeEventListener("load", reset);
      document.removeEventListener("visibilitychange", reset);
      window.removeEventListener("pointermove", disturb);
      window.removeEventListener("pointerdown", disturb);
    };
  }, [image, paused]);

  return <canvas className="lake" ref={canvas} aria-hidden="true" />;
}
