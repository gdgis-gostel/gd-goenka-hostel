import { useEffect, useRef } from "react";

/* Falling snow. It sits over the page but never blocks clicks. */
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let frame = 0;
    let last = performance.now();
    let flakes: { x: number; y: number; r: number; speed: number; phase: number }[] = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.min(160, Math.round(w / 9)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 2.4,
        speed: 20 + Math.random() * 40,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      for (const f of flakes) {
        f.y += (f.speed + f.r * 8) * dt;
        f.x += Math.sin(now / 1000 + f.phase) * 12 * dt;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}

export function Tree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} aria-hidden="true">
      <rect x="27" y="66" width="10" height="12" fill="#8b5a2b" />
      <path d="M32 10 48 32H40L54 50H44L60 68H4L20 50H10L24 32H16Z" fill="#1f8a4c" />
      <path d="M32 1l2.6 6 6.4.6-4.8 4.2 1.4 6.2-5.6-3.3-5.6 3.3 1.4-6.2L23 7.6l6.4-.6Z" fill="#ffd54a" />
      {[[30, 27, "#e5383b"], [38, 43, "#ffd54a"], [24, 45, "#fff"], [18, 61, "#e5383b"], [33, 59, "#4cc9f0"], [46, 62, "#ffd54a"]].map(([x, y, c]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={c as string} />
      ))}
    </svg>
  );
}

export function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true">
      <path d="M8 38C12 14 30 2 46 10c8 4 10 12 11 20L46 20l4 18Z" fill="#d62828" />
      <rect x="4" y="34" width="50" height="11" rx="5.5" fill="#fff" />
      <circle cx="57" cy="31" r="6.5" fill="#fff" />
    </svg>
  );
}

export function Lights() {
  const colors = ["#e5383b", "#ffd54a", "#2fbf71", "#4cc9f0"];
  return (
    <div aria-hidden="true" className="mb-10 flex max-w-2xl justify-between border-t border-white/40">
      {Array.from({ length: 14 }, (_, i) => {
        const c = colors[i % colors.length];
        return (
          <span
            key={i}
            className="twinkle block h-4 w-2.5 rounded-b-full rounded-t-sm"
            style={{ background: c, boxShadow: `0 0 12px 3px ${c}`, marginTop: i % 2 ? 8 : 2, animationDelay: `${(i % 4) * 0.35}s` }}
          />
        );
      })}
    </div>
  );
}
