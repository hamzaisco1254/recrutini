"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { submitBooking } from "@/server/booking";
import { LANGUAGES, languageLabel, type LanguageKey } from "@/lib/brand";
import type { DaySlots } from "@/lib/schedule";
import { localePath, t, type Locale } from "@/lib/i18n";
import { services } from "@/lib/services";

type Test = { id: string; title: string; official: string; sources: { text: string; url?: string }[] };

/**
 * Booking for professional orientation.
 *
 * Its own form, not the interview one: it asks where the person stands and
 * where they would like to go, which is what the psychologist reads before
 * the first session. It also shows the tests they will take, by name and
 * scientific source only: the tests themselves are opened later, by the
 * psychologist, after payment.
 */
export default function OrientationForm({
  locale,
  days,
  tzLabel,
  tests,
}: {
  locale: Locale;
  days: DaySlots[];
  tzLabel: string;
  tests: Test[];
}) {
  const router = useRouter();
  const c = t(locale);
  const b = c.book;
  const f = services(locale).form;

  const [situation, setSituation] = useState("");
  const [intake, setIntake] = useState({ studies: "", experience: "", target: "", goal: "", constraints: "" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", cvLink: "" });
  const [dateIdx, setDateIdx] = useState(0);
  const [time, setTime] = useState("");
  const [language, setLanguage] = useState<LanguageKey>(locale === "fr" ? "FR" : "EN");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const day = days[dateIdx];
  const summary = useMemo(() => {
    if (!day || !time) return f.summary;
    return `${day.dow} ${day.num} ${day.month}, ${time} · ${languageLabel(language)} · ${f.summary}`;
  }, [day, time, language, f.summary]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!situation) {
      setError(f.pickSituation);
      return;
    }
    startTransition(async () => {
      const res = await submitBooking({
        pack: "ORIENTATION",
        name: form.name,
        email: form.email,
        phone: form.phone,
        cvLink: form.cvLink,
        locale,
        language,
        date: day?.date ?? "",
        time,
        intake: { situation, ...intake },
      });
      if (res.ok) router.push(`${localePath(locale, `/status/${res.ref}`)}?new=1`);
      else setError(res.error);
    });
  }

  const text = (key: keyof typeof intake, label: string, ph: string, area = false, required = false) => (
    <div style={area ? { gridColumn: "1 / -1" } : undefined}>
      <label className="lbl" htmlFor={`or-${key}`}>
        {label}
      </label>
      {area ? (
        <textarea
          id={`or-${key}`}
          className="field"
          rows={3}
          required={required}
          maxLength={600}
          value={intake[key]}
          onChange={(e) => setIntake((v) => ({ ...v, [key]: e.target.value }))}
          placeholder={ph}
        />
      ) : (
        <input
          id={`or-${key}`}
          className="field"
          required={required}
          maxLength={300}
          value={intake[key]}
          onChange={(e) => setIntake((v) => ({ ...v, [key]: e.target.value }))}
          placeholder={ph}
        />
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 24 }}>
      {/* 1. Where they stand */}
      <section className="card pad-card">
        <h2 className="serif" style={{ fontSize: 23, margin: 0 }}>
          {f.aboutH}
        </h2>
        <div className="lbl" id="or-sit" style={{ marginTop: 22 }}>
          {f.situation}
        </div>
        <div role="radiogroup" aria-labelledby="or-sit" className="or-chips">
          {f.situations.map((s) => (
            <button
              key={s.key}
              type="button"
              role="radio"
              aria-checked={situation === s.key}
              className="chip"
              data-on={situation === s.key}
              onClick={() => setSituation(s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="field-grid">
          {text("studies", f.studies, f.studiesPh)}
          {text("experience", f.experience, f.experiencePh)}
          {text("target", f.target, f.targetPh, true)}
          {text("goal", f.goal, f.goalPh, true, true)}
          {text("constraints", f.constraints, f.constraintsPh, true)}
          <div style={{ gridColumn: "1 / -1" }}>
            <label className="lbl" htmlFor="or-cv">
              {f.cv}
            </label>
            <input
              id="or-cv"
              className="field"
              type="url"
              inputMode="url"
              autoCapitalize="none"
              spellCheck={false}
              value={form.cvLink}
              onChange={(e) => setForm((v) => ({ ...v, cvLink: e.target.value }))}
              placeholder={f.cvPh}
            />
          </div>
        </div>
      </section>

      {/* 2. First session */}
      <section className="card pad-card">
        <h2 className="serif" style={{ fontSize: 23, margin: 0 }}>
          {f.slotH}
        </h2>
        <p style={{ fontSize: 15, color: "#56544C", lineHeight: 1.55, margin: "10px 0 0" }}>{f.slotLead}</p>

        <div className="lbl" id="or-lang" style={{ marginTop: 26 }}>
          {b.sessionLang}
        </div>
        <div role="group" aria-labelledby="or-lang" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {LANGUAGES.map((l) => (
            <button
              key={l.key}
              type="button"
              className="chip"
              data-on={language === l.key}
              style={{ flex: "1 1 30%" }}
              onClick={() => setLanguage(l.key)}
              lang={l.key === "AR" ? "ar" : undefined}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="lbl" id="or-date" style={{ marginTop: 26 }}>
          {b.date}
        </div>
        {days.length === 0 ? (
          <p style={{ fontSize: 15, color: "#56544C" }}>{b.noSlots}</p>
        ) : (
          <div className="date-grid" role="group" aria-labelledby="or-date">
            {days.map((d, i) => (
              <button
                type="button"
                key={d.date}
                className="or-day"
                data-on={i === dateIdx}
                onClick={() => {
                  setDateIdx(i);
                  setTime("");
                }}
              >
                <span className="or-day-dow">{d.dow}</span>
                <span className="serif or-day-num">{d.num}</span>
                <span className="or-day-month">{d.month}</span>
              </button>
            ))}
          </div>
        )}

        {day && (
          <>
            <div className="lbl" id="or-time" style={{ marginTop: 26 }}>
              {b.time} · {tzLabel}
            </div>
            <div className="time-grid" role="group" aria-labelledby="or-time">
              {day.slots.map((s) => (
                <button
                  type="button"
                  key={s.time}
                  className="chip"
                  disabled={s.taken}
                  data-on={time === s.time}
                  onClick={() => setTime(s.time)}
                >
                  {s.time}
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      {/* 3. Contact details */}
      <section className="card pad-card">
        <h2 className="serif" style={{ fontSize: 23, margin: 0 }}>
          {f.detailsH}
        </h2>
        <div className="field-grid">
          <div>
            <label className="lbl" htmlFor="or-name">
              {b.fullName}
            </label>
            <input
              id="or-name"
              className="field"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
            />
          </div>
          <div>
            <label className="lbl" htmlFor="or-email">
              {b.email}
            </label>
            <input
              id="or-email"
              className="field"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={form.email}
              onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))}
              placeholder={b.emailPh}
            />
          </div>
          <div>
            <label className="lbl" htmlFor="or-phone">
              {b.phone}
            </label>
            <input
              id="or-phone"
              className="field"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm((v) => ({ ...v, phone: e.target.value }))}
              placeholder="+216 ..."
            />
          </div>
        </div>

        {error && (
          <div className="or-error" role="alert">
            {error}
          </div>
        )}

        <div className="submit-row">
          <div style={{ fontSize: 14.5, color: "#56544C", lineHeight: 1.5 }}>{summary}</div>
          <button
            type="submit"
            className="btn btn-primary btn-block-sm submit-btn"
            disabled={pending || !day || !time}
          >
            {pending ? c.common.sending : f.submit}
          </button>
        </div>
        <p style={{ fontSize: 13, color: "#86837A", marginTop: 12 }}>{f.note}</p>
      </section>

      {/* What they will take, by name and source only */}
      <section className="card pad-card or-tests">
        <h2 className="serif" style={{ fontSize: 20, margin: 0 }}>
          {f.testsH}
        </h2>
        <p style={{ fontSize: 14.5, color: "#56544C", lineHeight: 1.55, margin: "8px 0 0" }}>{f.testsLead}</p>
        <ul className="ft-list">
          {tests.map((x) => (
            <li key={x.id} className="ft-item">
              <div className="ft-head">
                <div>
                  <b>{x.title}</b>
                  <span>{x.official}</span>
                </div>
              </div>
              {x.sources.length > 0 && (
                <ul className="or-sources">
                  {x.sources.map((s) => (
                    <li key={s.text}>{s.text}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </section>

      <p style={{ fontSize: 14, color: "#56544C", margin: 0 }}>
        {f.other}{" "}
        <Link href={localePath(locale, "/book")} className="lp-textlink" style={{ display: "inline" }}>
          {f.otherLink}
        </Link>
      </p>
    </form>
  );
}
