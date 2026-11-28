"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import HeroField, { type FieldShape } from "./HeroField";
import type { LandingCopy } from "@/lib/landing";

const ORDER: FieldShape[] = ["path", "compass", "page"];

/**
 * The first screen: two lines, two doors, and the dot field behind them.
 *
 * Each line of the headline belongs to one service. Pointing at a line or at
 * its button turns the dots into that service's figure, so the picture and
 * the choice say the same thing. Left alone, the field moves through its
 * three figures on its own.
 */
export default function HeroStage({
  copy,
  children,
}: {
  copy: LandingCopy["hero"];
  /** Extra actions for the button row, rendered by the server. */
  children?: React.ReactNode;
}) {
  const [shape, setShape] = useState<FieldShape>("path");
  const held = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (held.current || document.hidden) return;
      setShape((s) => ORDER[(ORDER.indexOf(s) + 1) % ORDER.length]);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const show = (s: FieldShape) => ({
    onMouseEnter: () => {
      held.current = true;
      setShape(s);
    },
    onMouseLeave: () => {
      held.current = false;
    },
    onFocus: () => {
      held.current = true;
      setShape(s);
    },
    onBlur: () => {
      held.current = false;
    },
  });

  return (
    <section className="lp-hero">
      <HeroField shape={shape} />
      <div className="wrap lp-hero-in">
        <div className="lp-meta">
          <span>{copy.metaLeft}</span>
          <span>{copy.metaRight}</span>
        </div>

        <h1 className="lp-h1">
          <span className="lp-line" data-on={shape === "compass" ? "true" : undefined} {...show("compass")}>
            <span className="lp-mark">{copy.lineOrient}</span>
          </span>
          <span className="lp-line" data-on={shape === "page" ? "true" : undefined} {...show("page")}>
            <span className="lp-mark">{copy.linePrepare}</span>
            <i className="lp-stop" aria-hidden="true">
              .
            </i>
          </span>
        </h1>

        <p className="lp-sub">{copy.sub}</p>

        <div className="lp-ctas">
          <a
            href="#prepare"
            className="btn btn-primary btn-lg lp-cta"
            onClick={() => track("hero_path", { path: "prepare" })}
            {...show("page")}
          >
            {copy.ctaPrepare}
            <Arrow />
          </a>
          <a
            href="#orientation"
            className="btn btn-ghost btn-lg lp-cta"
            onClick={() => track("hero_path", { path: "orient" })}
            {...show("compass")}
          >
            {copy.ctaOrient}
            <Arrow />
          </a>
          {children}
        </div>

        <p className="lp-note">{copy.note}</p>
      </div>

      <div className="lp-fig" aria-hidden="true">
        <span className="lp-fig-n">
          {copy.fig} 0{ORDER.indexOf(shape) + 1}
        </span>
        <span className="lp-fig-name" key={shape}>
          {copy.figures[shape]}
        </span>
        <span className="lp-fig-ticks">
          {ORDER.map((s) => (
            <i key={s} data-on={s === shape ? "true" : undefined} />
          ))}
        </span>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
      <path d="M2.5 8h10M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
