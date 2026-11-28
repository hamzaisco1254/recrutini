"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A number that counts up to its value the first time it is seen.
 *
 * The server sends the final value, so the page is right without scripts and
 * for search engines. Screen readers get the final value only. Anyone who
 * asked for reduced motion gets it at once.
 */
export function CountUp({
  to,
  suffix = "",
  duration = 1500,
  className = "",
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration);
          setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  const width = String(to).length;
  return (
    <span ref={ref} className={`countup ${className}`}>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
      <span aria-hidden="true">
        <span className="countup-n" style={{ minWidth: `${width}ch` }}>
          {String(n).padStart(width, "0")}
        </span>
        {suffix}
      </span>
    </span>
  );
}

/**
 * Lets a block rise into place as it enters the screen.
 *
 * The hidden state exists only when scripts run (the stylesheet keys it on a
 * flag set in the document head), so nothing is ever invisible without them.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article";
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        // Shown once it enters the screen, and also when it is already above
        // it: someone who arrived by an anchor link must not scroll back up
        // into blocks that are still waiting to appear.
        if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      // The element type varies, so the ref is typed loosely on purpose.
      ref={ref as never}
      id={id}
      className={`rv ${className}`}
      data-in={seen ? "true" : undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
