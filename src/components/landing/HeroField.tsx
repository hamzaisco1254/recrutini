"use client";

import { useEffect, useRef } from "react";

/**
 * The field of dots behind the headline.
 *
 * One set of dots, three formations, each standing for something the site
 * does: a rising spiral (the way up), a compass (orientation) and a page with
 * one line kept (the CV). The dots travel from one formation to the next, so
 * the picture changes with the offer the visitor is looking at.
 *
 * It is decoration and is treated as such: hidden from assistive technology,
 * paused when off screen or in a background tab, drawn once and left still
 * for anyone who asked for reduced motion, and lighter on phones.
 */

export type FieldShape = "path" | "compass" | "page";

type Dot = { x: number; y: number; z: number; accent: boolean };
type Particle = Dot & { tx: number; ty: number; tz: number; ta: boolean; k: number; ph: number; s: number };

const INK = "20, 20, 15";
const ACCENT = "242, 183, 5";

/** Small seeded generator, so a formation is the same on every visit. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dust(n: number, r: () => number, spread = 1.25): Dot[] {
  const out: Dot[] = [];
  for (let i = 0; i < n; i++) {
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const rad = spread * Math.cbrt(0.25 + 0.75 * r());
    const s = Math.sqrt(1 - u * u);
    out.push({ x: rad * s * Math.cos(th), y: rad * u, z: rad * s * Math.sin(th), accent: false });
  }
  return out;
}

/** A spiral that narrows as it climbs, with the summit picked out. */
function pathShape(n: number): Dot[] {
  const r = rng(11);
  const out: Dot[] = [];
  const strand = Math.floor(n * 0.8);
  for (let i = 0; i < strand; i++) {
    const t = i / strand;
    const a = t * Math.PI * 7.5;
    const rad = 0.9 - 0.56 * t + (r() - 0.5) * 0.09;
    out.push({
      x: rad * Math.cos(a),
      y: -0.98 + 1.86 * t + (r() - 0.5) * 0.07,
      z: rad * Math.sin(a),
      accent: t > 0.93,
    });
  }
  const top = Math.floor(n * 0.05);
  for (let i = 0; i < top; i++) {
    const a = r() * Math.PI * 2;
    const rad = 0.09 * Math.sqrt(r());
    out.push({ x: rad * Math.cos(a), y: 0.98 + (r() - 0.5) * 0.1, z: rad * Math.sin(a), accent: true });
  }
  return out.concat(dust(n - out.length, r));
}

/** A compass: a rim, four marks, and a needle whose north half is yellow. */
function compassShape(n: number): Dot[] {
  const r = rng(23);
  const out: Dot[] = [];
  const flat = () => (r() - 0.5) * 0.05;
  const rim = Math.floor(n * 0.42);
  for (let i = 0; i < rim; i++) {
    const a = (i / rim) * Math.PI * 2;
    const rad = 0.94 + (r() - 0.5) * 0.025;
    out.push({ x: rad * Math.cos(a), y: rad * Math.sin(a), z: flat(), accent: false });
  }
  const inner = Math.floor(n * 0.12);
  for (let i = 0; i < inner; i++) {
    const a = (i / inner) * Math.PI * 2;
    out.push({ x: 0.66 * Math.cos(a), y: 0.66 * Math.sin(a), z: flat(), accent: false });
  }
  const ticks = Math.floor(n * 0.12);
  for (let i = 0; i < ticks; i++) {
    const a = (Math.floor(r() * 4) * Math.PI) / 2;
    const rad = 0.74 + r() * 0.18;
    const w = (r() - 0.5) * 0.03;
    out.push({ x: rad * Math.cos(a) - w * Math.sin(a), y: rad * Math.sin(a) + w * Math.cos(a), z: flat(), accent: false });
  }
  // The needle points up and to the right, the way a chart of progress does.
  const dir = (58 * Math.PI) / 180;
  const needle = Math.floor(n * 0.26);
  for (let i = 0; i < needle; i++) {
    const s = (r() * 2 - 1) * 0.6;
    const half = 0.1 * (1 - Math.abs(s) / 0.6);
    const w = (r() * 2 - 1) * half;
    out.push({
      x: s * Math.cos(dir) - w * Math.sin(dir),
      y: s * Math.sin(dir) + w * Math.cos(dir),
      z: flat(),
      accent: s > 0.02,
    });
  }
  return out.concat(dust(n - out.length, r, 1.3));
}

/** A page: an outline, a heading, lines of text, and one line worth keeping. */
function pageShape(n: number): Dot[] {
  const r = rng(37);
  const out: Dot[] = [];
  const flat = () => (r() - 0.5) * 0.04;
  const W = 0.62;
  const H = 0.86;
  const edge = Math.floor(n * 0.24);
  for (let i = 0; i < edge; i++) {
    const t = (i / edge) * (4 * W + 4 * H);
    let x: number;
    let y: number;
    if (t < 2 * W) [x, y] = [-W + t, H];
    else if (t < 2 * W + 2 * H) [x, y] = [W, H - (t - 2 * W)];
    else if (t < 4 * W + 2 * H) [x, y] = [W - (t - 2 * W - 2 * H), -H];
    else [x, y] = [-W, -H + (t - 4 * W - 2 * H)];
    out.push({ x, y, z: flat(), accent: false });
  }
  const left = -0.44;
  const full = 0.88;
  const head = Math.floor(n * 0.08);
  for (let i = 0; i < head; i++) {
    out.push({ x: left + r() * 0.4, y: 0.62 + (r() - 0.5) * 0.06, z: flat(), accent: false });
  }
  const rows = [0.86, 0.7, 1, 0.56, 0.8, 0.66, 0.9, 0.42];
  const keep = 2; // the highlighted line
  const perRow = Math.floor((n * 0.5) / rows.length);
  rows.forEach((len, row) => {
    const y = 0.4 - row * 0.13;
    const count = row === keep ? Math.floor(perRow * 1.5) : perRow;
    for (let i = 0; i < count; i++) {
      out.push({
        x: left + r() * full * len,
        y: y + (r() - 0.5) * (row === keep ? 0.05 : 0.018),
        z: flat(),
        accent: row === keep,
      });
    }
  });
  // A tick at the foot of the page.
  const tick = Math.floor(n * 0.07);
  for (let i = 0; i < tick; i++) {
    const t = r();
    const [x, y] =
      t < 0.35
        ? [0.14 + (t / 0.35) * 0.1, -0.62 - (t / 0.35) * 0.1]
        : [0.24 + ((t - 0.35) / 0.65) * 0.22, -0.72 + ((t - 0.35) / 0.65) * 0.26];
    out.push({ x: x + (r() - 0.5) * 0.02, y: y + (r() - 0.5) * 0.02, z: flat(), accent: false });
  }
  return out.concat(dust(n - out.length, r, 1.3));
}

const SHAPES: Record<FieldShape, (n: number) => Dot[]> = {
  path: pathShape,
  compass: compassShape,
  page: pageShape,
};

/** A fixed shuffle, so dots cross the field instead of sliding in rank order. */
function shuffled(n: number, seed: number) {
  const r = rng(seed);
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export default function HeroField({ shape }: { shape: FieldShape }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shapeRef = useRef<FieldShape>(shape);
  const retarget = useRef<(s: FieldShape) => void>(() => {});

  useEffect(() => {
    shapeRef.current = shape;
    retarget.current(shape);
  }, [shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 860px)").matches;
    const count = small ? 460 : 920;
    const seedPos = rng(5);

    const particles: Particle[] = dust(count, seedPos, 2.6).map((d) => ({
      ...d,
      tx: 0,
      ty: 0,
      tz: 0,
      ta: false,
      k: 0.03 + seedPos() * 0.05,
      ph: seedPos() * Math.PI * 2,
      s: 0.75 + seedPos() * 0.9,
    }));

    const cache = new Map<FieldShape, Dot[]>();
    const assign = (s: FieldShape) => {
      let dots = cache.get(s);
      if (!dots) {
        dots = SHAPES[s](count);
        cache.set(s, dots);
      }
      const order = shuffled(count, s === "path" ? 3 : s === "compass" ? 7 : 13);
      for (let i = 0; i < count; i++) {
        const d = dots[order[i]];
        const p = particles[i];
        p.tx = d.x;
        p.ty = d.y;
        p.tz = d.z;
        p.ta = d.accent;
      }
    };
    assign(shapeRef.current);
    if (still) {
      for (const p of particles) {
        p.x = p.tx;
        p.y = p.ty;
        p.z = p.tz;
        p.accent = p.ta;
      }
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let R = 0;
    const measure = () => {
      const box = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (w >= 900) {
        cx = w * 0.735;
        cy = h * 0.5;
        R = Math.min(w * 0.25, h * 0.4);
      } else {
        cx = w * 0.5;
        cy = h * 0.36;
        R = Math.min(w * 0.46, h * 0.3);
      }
    };

    let rot = 0.6;
    let tilt = 0.24;
    let px = 0;
    let py = 0;
    let time = 0;

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const f = 3.4;
      for (const p of particles) {
        const wob = still ? 0 : Math.sin(time * 0.9 + p.ph) * 0.012;
        const x = p.x + wob;
        const y = p.y + Math.cos(time * 0.7 + p.ph) * (still ? 0 : 0.012);
        const z = p.z;
        const x1 = x * cr + z * sr;
        const z1 = -x * sr + z * cr;
        const y1 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        const scale = f / (f - z2);
        const depth = Math.min(1, Math.max(0, (z2 + 1.2) / 2.4));
        const sx = cx + x1 * R * scale;
        const sy = cy - y1 * R * scale;
        const size = p.s * (0.55 + depth * 0.95) * (p.accent ? 1.35 : 1);
        ctx.fillStyle = p.accent
          ? `rgba(${ACCENT}, ${0.55 + depth * 0.45})`
          : `rgba(${INK}, ${0.14 + depth * 0.62})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let raf = 0;
    let last = 0;
    let visible = true;
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      time += dt;
      const spinning = shapeRef.current === "path";
      if (spinning) {
        rot += dt * 0.3;
      } else {
        // Bring the angle back near zero, then rock gently so the figure stays readable.
        rot = Math.atan2(Math.sin(rot), Math.cos(rot));
        const target = Math.sin(time * 0.5) * 0.4 + px * 0.25;
        rot += (target - rot) * Math.min(1, dt * 2.4);
      }
      const tiltTo = (spinning ? 0.26 : 0.1) + py * 0.16;
      tilt += (tiltTo - tilt) * Math.min(1, dt * 3);
      for (const p of particles) {
        const e = 1 - Math.pow(1 - p.k, dt * 60);
        p.x += (p.tx - p.x) * e;
        p.y += (p.ty - p.y) * e;
        p.z += (p.tz - p.z) * e;
        // The colour follows once the dot is most of the way there.
        if (p.accent !== p.ta && Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) < 0.25) p.accent = p.ta;
      }
      draw();
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (still || raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    retarget.current = (s) => {
      assign(s);
      if (still) {
        for (const p of particles) {
          p.x = p.tx;
          p.y = p.ty;
          p.z = p.tz;
          p.accent = p.ta;
        }
        rot = s === "path" ? 0.6 : 0;
        tilt = s === "path" ? 0.26 : 0.1;
        draw();
      }
    };

    const onResize = () => {
      measure();
      draw();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    const onPointer = (e: PointerEvent) => {
      px = (e.clientX / window.innerWidth) * 2 - 1;
      py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    document.addEventListener("visibilitychange", onVisibility);
    if (!small) window.addEventListener("pointermove", onPointer, { passive: true });

    measure();
    if (still) {
      rot = shapeRef.current === "path" ? 0.6 : 0;
      draw();
    } else {
      start();
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      retarget.current = () => {};
    };
  }, []);

  return <canvas ref={canvasRef} className="lp-field" aria-hidden="true" />;
}
