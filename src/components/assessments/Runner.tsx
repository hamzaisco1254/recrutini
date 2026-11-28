"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { completeAssessment, saveAnswers } from "@/server/assessments";
import { ac } from "@/assessments/copy";
import type { Answers, PublicItem, ScaleOption } from "@/assessments/types";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Administration: one item per screen.
 *
 * Generic on purpose. It knows nothing about any instrument: it is handed
 * items, an optional shared scale and the answers already saved, and it never
 * sees a key or a scale name. Scoring happens on the server when it finishes.
 *
 * Every answer is saved as it is given. Saves go out one at a time and each
 * carries the whole answer sheet, so the stored sheet can never be older than
 * the last one that arrived, and closing the tab loses at most the answer
 * that was in flight.
 */

type Phase = "intro" | "items" | "review";
type SaveState = "idle" | "saving" | "saved" | "offline" | "access";

export default function Runner({
  code,
  locale,
  title,
  prompt,
  instructions,
  items,
  scale,
  initialAnswers,
  requireAll,
  langNote,
  notice,
  noticeHref,
  noticeLabel,
}: {
  code: string;
  locale: Locale;
  title: string;
  prompt?: string;
  instructions: string[];
  items: PublicItem[];
  scale: ScaleOption[] | null;
  initialAnswers: Answers;
  requireAll: boolean;
  /** Shown before the first item when the items are not in the page's language. */
  langNote?: string;
  /** A licence notice that must appear on the opening screen of the sitting. */
  notice?: string;
  noticeHref?: string;
  noticeLabel?: string;
}) {
  const c = ac(locale).run;
  const router = useRouter();
  const total = items.length;

  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const firstOpen = useMemo(() => {
    const i = items.findIndex((it) => initialAnswers[it.id] === undefined);
    return i === -1 ? total - 1 : i;
    // Computed once, from what the server sent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const started = Object.keys(initialAnswers).length > 0;

  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(firstOpen);
  const [save, setSave] = useState<SaveState>("idle");
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const answersRef = useRef(answers);
  const busy = useRef(false);
  const dirty = useRef(false);
  const retry = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advance = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemRef = useRef<HTMLHeadingElement | null>(null);

  const flush = useCallback(async () => {
    if (busy.current) {
      dirty.current = true;
      return;
    }
    busy.current = true;
    setSave("saving");
    do {
      dirty.current = false;
      let res: Awaited<ReturnType<typeof saveAnswers>>;
      try {
        res = await saveAnswers({ code, answers: answersRef.current });
      } catch {
        res = { ok: false, error: "server" };
      }
      if (!res.ok) {
        busy.current = false;
        if (res.error === "access") {
          setSave("access");
          return;
        }
        // A closed sitting has already been scored: nothing more to save.
        if (res.error === "closed") {
          setSave("saved");
          return;
        }
        setSave("offline");
        if (retry.current) clearTimeout(retry.current);
        retry.current = setTimeout(() => void flush(), 4000);
        return;
      }
    } while (dirty.current);
    busy.current = false;
    setSave("saved");
  }, [code]);

  useEffect(
    () => () => {
      if (retry.current) clearTimeout(retry.current);
      if (advance.current) clearTimeout(advance.current);
    },
    [],
  );

  const item = items[index];
  const options = item?.options ?? scale ?? [];
  const current = item ? answers[item.id] : undefined;
  const answeredCount = items.reduce((n, it) => n + (answers[it.id] !== undefined ? 1 : 0), 0);
  const missing = items.filter((it) => answers[it.id] === undefined);

  const go = useCallback(
    (to: number) => {
      if (advance.current) clearTimeout(advance.current);
      if (to >= total) {
        setPhase("review");
        return;
      }
      setIndex(Math.max(0, to));
      setPhase("items");
    },
    [total],
  );

  /**
   * Record an answer. `moveOn` is true for a tap, a click or a number key:
   * the next item follows after a short beat. It is false when the radio
   * changed through the arrow keys, so a keyboard user can move through the
   * options without being carried to the next item.
   */
  const choose = useCallback(
    (value: number, moveOn: boolean) => {
      if (!item) return;
      const next = { ...answersRef.current, [item.id]: value };
      answersRef.current = next;
      setAnswers(next);
      setError(null);
      void flush();
      if (!moveOn) return;
      if (advance.current) clearTimeout(advance.current);
      const at = index;
      advance.current = setTimeout(() => go(at + 1), 260);
    },
    [flush, go, index, item],
  );

  const canNext = current !== undefined || !requireAll;

  // Move focus to the new item so a screen reader announces it.
  useEffect(() => {
    if (phase === "items") itemRef.current?.focus({ preventScroll: true });
  }, [index, phase]);

  // Number keys answer; arrows move. Ignored while typing or with modifiers.
  // One listener for the life of the component, reading the latest state
  // through a ref, so a key pressed in the instant after an item appears is
  // never lost between two registrations.
  const live = useRef({ phase, options, index, canNext, choose, go });
  live.current = { phase, options, index, canNext, choose, go };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const s = live.current;
      if (s.phase !== "items") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "TEXTAREA" || tag === "SELECT") return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= s.options.length) {
        e.preventDefault();
        s.choose(s.options[n - 1].value, true);
      } else if (e.key === "ArrowLeft" && s.index > 0) {
        e.preventDefault();
        s.go(s.index - 1);
      } else if (e.key === "ArrowRight" && s.canNext) {
        e.preventDefault();
        s.go(s.index + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function finish() {
    setFinishing(true);
    setError(null);
    let res: Awaited<ReturnType<typeof completeAssessment>>;
    try {
      res = await completeAssessment({ code, answers: answersRef.current });
    } catch {
      res = { ok: false, error: "server" };
    }
    if (res.ok) {
      router.push(localePath(locale, `/assessments/report/${code}`));
      return;
    }
    setFinishing(false);
    if (res.error === "incomplete") {
      const first = items.findIndex((it) => answersRef.current[it.id] === undefined);
      if (first >= 0) go(first);
      return;
    }
    setError(res.error === "access" ? c.errAccess : c.errServer);
  }

  const pct = Math.round((answeredCount / total) * 100);

  /* ---------- instructions ---------- */
  if (phase === "intro") {
    return (
      <div className="ac-run">
        <div className="eyebrow">{title}</div>
        <h1 className="serif ac-h1">{c.instructionsH}</h1>
        {langNote && (
          <div className="ac-note" data-tone="warn" style={{ marginTop: 18 }}>
            {langNote}
          </div>
        )}
        <ul className="ac-list" style={{ marginTop: 18 }}>
          {instructions.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div className="card pad-card" style={{ marginTop: 28 }}>
          <div className="ac-tag">{c.codeH}</div>
          <div className="ac-code">{code}</div>
          <p className="ac-small" style={{ margin: "10px 0 0" }}>
            {c.codeNote}
          </p>
        </div>

        <div className="ac-actions">
          <button type="button" className="btn btn-primary btn-lg btn-block-sm" onClick={() => go(firstOpen)}>
            {started ? c.resumeAt(Math.min(firstOpen + 1, total), total) : c.begin}
          </button>
        </div>

        {notice && (
          <p className="ac-attrib">
            {notice}{" "}
            {noticeHref && noticeLabel && (
              <a href={noticeHref} className="ac-link">
                {noticeLabel}
              </a>
            )}
          </p>
        )}
      </div>
    );
  }

  /* ---------- review ---------- */
  if (phase === "review") {
    const blocked = requireAll && missing.length > 0;
    return (
      <div className="ac-run">
        <Progress pct={pct} label={c.progress} />
        <h1 className="serif ac-h1" style={{ marginTop: 28 }}>
          {c.reviewH}
        </h1>
        <p className="ac-lead">
          {missing.length === 0
            ? c.reviewAll
            : requireAll
              ? c.reviewMissing(missing.length)
              : c.reviewSkipped(missing.length)}
        </p>
        {error && (
          <p className="ac-error" role="alert" style={{ marginTop: 16 }}>
            {error}
          </p>
        )}
        <div className="ac-actions">
          {blocked ? (
            <button
              type="button"
              className="btn btn-primary btn-block-sm"
              onClick={() => go(items.findIndex((it) => answers[it.id] === undefined))}
            >
              {c.goMissing}
            </button>
          ) : (
            <button type="button" className="btn btn-primary btn-lg btn-block-sm" onClick={finish} disabled={finishing}>
              {finishing ? c.finishing : c.finish}
            </button>
          )}
          <button type="button" className="btn btn-ghost btn-block-sm" onClick={() => go(total - 1)} disabled={finishing}>
            {c.change}
          </button>
        </div>
        <SaveLine state={save} c={c} />
      </div>
    );
  }

  /* ---------- one item ---------- */
  return (
    <div className="ac-run">
      <Progress pct={pct} label={c.progress} />
      <div className="ac-run-top">
        <span>
          {c.question(index + 1, total)}
          {item.group ? ` · ${item.group}` : ""}
        </span>
        <span>{title}</span>
      </div>

      {prompt && <p className="ac-prompt">{prompt}</p>}
      <h1
        ref={itemRef}
        tabIndex={-1}
        className="ac-item"
        data-mono={item.mono ? "true" : undefined}
        style={prompt ? undefined : { marginTop: 30 }}
        id="ac-item"
      >
        {item.text}
      </h1>

      <fieldset className="ac-options" aria-labelledby="ac-item">
        {options.map((o, i) => (
          <label
            key={o.value}
            className="ac-option"
            data-on={current === o.value ? "true" : undefined}
            // A real tap or click has detail >= 1; a click synthesised from
            // the keyboard has 0 and must not move on.
            onClick={(e) => e.detail > 0 && choose(o.value, true)}
          >
            <input
              type="radio"
              name={`ac-${item.id}`}
              value={o.value}
              checked={current === o.value}
              onChange={() => choose(o.value, false)}
            />
            <span className="ac-option-key" aria-hidden="true">
              {i + 1}
            </span>
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>

      <div className="ac-run-actions">
        <button type="button" className="btn btn-ghost" onClick={() => go(index - 1)} disabled={index === 0}>
          {c.back}
        </button>
        <button type="button" className="btn btn-primary" onClick={() => go(index + 1)} disabled={!canNext}>
          {current === undefined && !requireAll ? c.skip : c.next}
        </button>
      </div>

      <SaveLine state={save} c={c} />
      <p className="ac-keys">{c.keys}</p>
    </div>
  );
}

function Progress({ pct, label }: { pct: number; label: string }) {
  return (
    <div
      className="ac-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <i style={{ width: `${pct}%` }} />
    </div>
  );
}

function SaveLine({ state, c }: { state: SaveState; c: ReturnType<typeof ac>["run"] }) {
  const text =
    state === "saving"
      ? c.saving
      : state === "saved"
        ? c.saved
        : state === "offline"
          ? c.offline
          : state === "access"
            ? c.errAccess
            : "";
  return (
    <div className="ac-save" data-state={state} role="status" aria-live="polite">
      {text}
    </div>
  );
}
