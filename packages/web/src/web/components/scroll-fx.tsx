import { useEffect, useRef } from "react";

/**
 * Full-page scroll atmosphere: a fixed milkshake background with slow parallax,
 * strawberries and raspberries falling past the content at different depths,
 * and drifting snowflakes. Purely decorative (aria-hidden, pointer-events none).
 * Motion is skipped entirely when the user prefers reduced motion.
 */

const BG = "/images/bg-milkshake.jpg";

type Fruit = {
  src: string;
  x: number; // % of viewport width
  size: number; // px width
  depth: number; // px fallen per px scrolled (0.3 far .. 1.1 near)
  spin: number; // deg rotated per px scrolled
  start: number; // 0..1 initial vertical phase
  rot: number; // base rotation
  mobile: boolean; // shown on small screens too
};

const FRUITS: Fruit[] = [
  { src: "berry-1", x: 4, size: 120, depth: 0.85, spin: 0.12, start: 0.05, rot: -18, mobile: true },
  { src: "rasp-bl", x: 16, size: 56, depth: 0.55, spin: 0.2, start: 0.42, rot: 12, mobile: false },
  { src: "berry-2", x: 80, size: 112, depth: 1.05, spin: -0.08, start: 0.22, rot: 8, mobile: true },
  { src: "rasp-left", x: 91, size: 58, depth: 0.6, spin: 0.16, start: 0.7, rot: -20, mobile: true },
  { src: "berry-3", x: 70, size: 92, depth: 0.7, spin: 0.1, start: 0.6, rot: 24, mobile: true },
  { src: "berry-1", x: 30, size: 84, depth: 0.45, spin: -0.1, start: 0.85, rot: -6, mobile: false },
  { src: "rasp-br", x: 56, size: 44, depth: 0.9, spin: 0.25, start: 0.12, rot: 30, mobile: false },
  { src: "berry-2", x: 6, size: 96, depth: 0.35, spin: 0.06, start: 0.8, rot: 14, mobile: false },
  { src: "berry-3", x: 92, size: 74, depth: 0.4, spin: -0.07, start: 0.35, rot: -12, mobile: true },
];

type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; alpha: number };

function makeFlakes(count: number, w: number, h: number): Flake[] {
  return Array.from({ length: count }, (): Flake => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.8 + Math.random() * 2.6,
    vy: 0.25 + Math.random() * 0.7,
    sway: 0.3 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.45 + Math.random() * 0.5,
  }));
}

export function ScrollFx() {
  const bgRef = useRef<HTMLDivElement>(null);
  const fruitRefs = useRef<(HTMLImageElement | null)[]>([]);
  const flakeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    let target = window.scrollY;
    let current = target;
    let vel = 0; // scroll velocity, pushes snow down and sideways
    let raf = 0;
    let last = performance.now();

    // Snow: DOM flakes, positioned in viewport pixels
    let w = window.innerWidth;
    let h = window.innerHeight;
    const flakeCount = isMobile ? 28 : 55;
    const flakeEls = flakeRefs.current;
    const flakes = makeFlakes(flakeCount, w, h);
    flakes.forEach((f, i) => {
      const el = flakeEls[i];
      if (el) el.style.width = el.style.height = `${f.r * 2}px`;
    });
    let time = 0;

    const paintBg = (y: number) => {
      // Background moves up at a fraction of scroll speed, capped so the
      // oversized layer always covers the viewport.
      const cap = h * 0.06;
      const shift = Math.min(y * 0.18, cap);
      if (bgRef.current) bgRef.current.style.transform = `translate3d(0, ${-shift}px, 0) scale(1.14)`;
    };

    const paintFruit = (y: number) => {
      const span = h + 240;
      FRUITS.forEach((f, i) => {
        const el = fruitRefs.current[i];
        if (!el || (isMobile && !f.mobile)) return;
        const base = f.start * span;
        // Wrap so pieces keep falling forever as the page scrolls.
        const fall = ((((base + y * f.depth) % span) + span) % span) - 120;
        const spin = f.rot + y * f.spin;
        el.style.transform = `translate3d(0, ${fall.toFixed(1)}px, 0) rotate(${spin.toFixed(1)}deg)`;
      });
    };

    const moveSnow = (dt: number) => {
      time += dt;
      const gust = Math.max(-1, Math.min(1, vel / 20));
      flakes.forEach((f, i) => {
        const el = flakeEls[i];
        if (!el) return;
        f.y += (f.vy + Math.abs(vel) * 0.02) * dt * 0.06;
        f.x += Math.sin(time * 0.0006 * f.sway + f.phase) * 0.18 * dt * 0.06 + gust * 0.12 * dt * 0.06;
        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        if (f.x < -8) f.x = w + 8;
        if (f.x > w + 8) f.x = -8;
        el.style.transform = `translate3d(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px, 0)`;
      });
    };

    const frame = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const prev = current;
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.3) current = target;
      vel = current - prev;

      paintBg(current);
      paintFruit(current);
      moveSnow(dt);

      // Keep the loop alive while snow animates; it is cheap at this count.
      raf = requestAnimationFrame(frame);
    };

    const onScroll = () => {
      target = window.scrollY;
    };
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame((t) => {
      last = t;
      frame(t);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Background cover with dark overlay and brand glow */}
      <div className="fixed inset-0 -z-20 overflow-hidden bg-[#070a14]">
        <div
          ref={bgRef}
          className="absolute inset-0 will-change-transform bg-cover bg-center"
          style={{ backgroundImage: `url(${BG})`, transform: "scale(1.14)" }}
        />
      </div>
      <div className="fixed inset-0 -z-10 glow-bg opacity-50" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#070a14]/55 via-[#070a14]/35 to-[#070a14]/75" />

      {/* Falling fruit, behind the content */}
      <div className="fixed inset-0 -z-[5] overflow-hidden">
        {FRUITS.map((f, i) => {
          const hidden = f.mobile ? "" : "hidden md:block";
          return (
            <img
              key={f.src + i}
              ref={(el) => {
                fruitRefs.current[i] = el;
              }}
              src={`/images/fruit/${f.src}.png`}
              alt=""
              draggable={false}
              className={`absolute top-0 will-change-transform drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] ${hidden}`}
              style={{ left: `${f.x}%`, width: f.size, transform: `translate3d(0, -200px, 0) rotate(${f.rot}deg)`, opacity: 0.92 }}
            />
          );
        })}
      </div>

      {/* Snowfall, above the page but never catches pointer input */}
      <div className="fixed inset-0 z-[6] overflow-hidden">
        {Array.from({ length: 55 }, (_, i) => (
          <span
            key={i}
            ref={(el) => {
              flakeRefs.current[i] = el;
            }}
            className={`absolute left-0 top-0 rounded-full bg-white/75 shadow-[0_0_5px_rgba(255,255,255,0.6)] will-change-transform ${i >= 28 ? "hidden md:block" : ""}`}
            style={{ width: 4, height: 4 }}
          />
        ))}
      </div>
    </div>
  );
}
