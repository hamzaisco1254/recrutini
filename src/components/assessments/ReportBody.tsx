import "server-only";
import type { Locale } from "@/lib/i18n";
import { ac } from "@/assessments/copy";
import type {
  AssessmentResult,
  BigFiveDomain,
  BigFiveResult,
  InstrumentMeta,
  ReasoningResult,
  RiasecArea,
  RiasecResult,
} from "@/assessments/types";
import { AREAS } from "@/assessments/onet-ip/items";
import {
  AREA_EXPLORE,
  AREA_FIELDS,
  AREA_NAME,
  AREA_WORK,
  JOB_ZONES,
  OCCUPATIONS,
} from "@/assessments/onet-ip/content";
import { DOMAINS, band } from "@/assessments/ipip-neo-120/scoring";
import { DOMAIN_CONTENT } from "@/assessments/ipip-neo-120/content";
import { AREA_LABEL, REASONING_AREAS, REASONING_ITEMS } from "@/assessments/reasoning/items";
import { REASONING_KEY } from "@/assessments/reasoning/key";

/**
 * Reporting: turns a stored result into the page a candidate reads.
 *
 * It only reads scores and looks up interpretation text. It computes nothing
 * that scoring did not already compute, and it never states more than the
 * instrument supports: raw scores, no percentiles, no comparison with other
 * people, and limits printed on every report.
 */
export default function ReportBody({
  meta,
  result,
  locale,
}: {
  meta: InstrumentMeta;
  result: AssessmentResult;
  locale: Locale;
}) {
  const c = ac(locale);
  return (
    <>
      {result.kind === "riasec" && <Riasec result={result} locale={locale} />}
      {result.kind === "bigfive" && <BigFive result={result} locale={locale} />}
      {result.kind === "reasoning" && <Reasoning result={result} locale={locale} />}

      <section className="ac-section">
        <h2 className="serif ac-h2">{c.report.limitsH}</h2>
        <div className="ac-note" data-tone="warn" style={{ marginBottom: 14 }}>
          {meta.validationNote[locale]}
        </div>
        <ul className="ac-list">
          {meta.limitations[locale].map((x) => (
            <li key={x}>{x}</li>
          ))}
          <li>{c.report.notClinical}</li>
        </ul>
      </section>

      {meta.references.length > 0 && (
        <section className="ac-section">
          <h2 className="serif ac-h2">{c.report.refsH}</h2>
          <References meta={meta} />
        </section>
      )}

      {meta.attribution && <p className="ac-attrib">{meta.attribution[locale]}</p>}
    </>
  );
}

export function References({ meta }: { meta: InstrumentMeta }) {
  return (
    <ul className="ac-list" style={{ fontSize: 14.5 }}>
      {meta.references.map((r) => (
        <li key={r.text}>
          {r.text}{" "}
          {r.url && (
            <a href={r.url} target="_blank" rel="noreferrer" className="ac-link" style={{ wordBreak: "break-all" }}>
              {r.url.replace(/^https?:\/\//, "")}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ---------- career interests ---------- */

function Riasec({ result, locale }: { result: RiasecResult; locale: Locale }) {
  const c = ac(locale);
  const r = c.riasec;
  const top = result.ranked.slice(0, 3);
  const lowest = result.ranked[result.ranked.length - 1];
  const name = (a: RiasecArea) => AREA_NAME[a][locale];
  const and = locale === "fr" ? " et " : " and ";
  const join = (xs: string[]) =>
    xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")}${and}${xs[xs.length - 1]}`;

  return (
    <>
      <section className="ac-section">
        <h2 className="serif ac-h2">{r.profileH}</h2>
        <ul className="ac-bars">
          {AREAS.map((a) => (
            <li key={a}>
              <div className="ac-bar-top">
                <span className="ac-bar-name">{name(a)}</span>
                <span className="ac-bar-val">
                  {result.scores[a]} {r.scoreOf}
                </span>
              </div>
              <div className="ac-track" aria-hidden="true">
                <div
                  className="ac-fill"
                  data-top={!result.flat && top.includes(a) ? "true" : undefined}
                  style={{ width: `${(result.scores[a] / 40) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="ac-small" style={{ marginTop: 14 }}>
          {c.report.rawNote}
        </p>
      </section>

      {result.flat ? (
        <section className="ac-section">
          <div className="ac-note" data-tone="warn">
            {c.report.notInterpretable}
          </div>
        </section>
      ) : (
        <>
          <section className="ac-section">
            <h2 className="serif ac-h2">{r.codeH}</h2>
            <div className="ac-codeletters" aria-label={top.join("")}>
              {top.map((a) => (
                <span key={a} aria-hidden="true">
                  {a}
                </span>
              ))}
            </div>
            <p className="ac-p">
              <b>{join(top.map(name))}.</b> {r.codeLead}
            </p>
            {result.ties.map((group) => (
              <div className="ac-note" key={group.join("")} style={{ marginTop: 10 }}>
                {r.tie(join(group.map(name)))}
              </div>
            ))}
          </section>

          <section className="ac-section">
            <h2 className="serif ac-h2">{r.topH}</h2>
            {top.map((a) => (
              <article className="card ac-area" key={a}>
                <div className="ac-area-head">
                  <h3 className="serif" style={{ fontSize: 20, margin: 0 }}>
                    {name(a)}
                  </h3>
                  <span className="ac-bar-val">
                    {result.scores[a]} {r.scoreOf}
                  </span>
                </div>
                <p className="ac-p">{AREA_WORK[a][locale]}</p>
                <p className="ac-p">{AREA_FIELDS[a][locale]}</p>
                <div className="ac-two">
                  <div>
                    <p className="ac-tag">{r.strengthsH}</p>
                    <p className="ac-p" style={{ fontSize: 15 }}>
                      {r.strengths(name(a))}
                    </p>
                  </div>
                  <div>
                    <p className="ac-tag">{r.exploreH}</p>
                    <ul className="ac-list" style={{ fontSize: 15 }}>
                      {AREA_EXPLORE[a][locale].map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="ac-section">
            <h2 className="serif ac-h2">{r.occH}</h2>
            <p className="ac-p" style={{ maxWidth: "70ch" }}>
              {r.occLead}
            </p>
            {top.map((a) => (
              <article className="card ac-area" key={a}>
                <h3 className="serif" style={{ fontSize: 19, margin: 0 }}>
                  {name(a)}
                </h3>
                {JOB_ZONES.map((z) => {
                  const list = OCCUPATIONS[a].filter(([zone]) => zone === z.zone);
                  if (list.length === 0) return null;
                  return (
                    <div className="ac-zone" key={z.zone}>
                      <div className="ac-zone-title">{z.title[locale]}</div>
                      <div className="ac-zone-plain">{z.plain[locale]}</div>
                      <ul className="ac-occ">
                        {list.map(([, en, fr]) => (
                          <li key={en}>{locale === "fr" ? fr : en}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </article>
            ))}
          </section>

          <section className="ac-section">
            <h2 className="serif ac-h2">{r.lowH}</h2>
            <p className="ac-p">{r.low(name(lowest))}</p>
            <p className="ac-p" style={{ color: "var(--muted)" }}>
              {AREA_WORK[lowest][locale]}
            </p>
          </section>

          <NextSteps title={r.nextH} items={r.next} />
        </>
      )}
    </>
  );
}

/* ---------- personality ---------- */

function BigFive({ result, locale }: { result: BigFiveResult; locale: Locale }) {
  const c = ac(locale);
  const b = c.bigfive;
  const pos = (mean: number) => `${((mean - 1) / 4) * 100}%`;
  const fmt = (n: number) => n.toFixed(1).replace(".", locale === "fr" ? "," : ".");

  return (
    <>
      <section className="ac-section">
        <h2 className="serif ac-h2">{b.domainsH}</h2>
        <ul className="ac-bars">
          {DOMAINS.map((d: BigFiveDomain) => {
            const mean = result.domains[d].sum / 24;
            return (
              <li key={d}>
                <div className="ac-bar-top">
                  <span className="ac-bar-name">{DOMAIN_CONTENT[d].name[locale]}</span>
                  <span className="ac-bar-val">
                    {fmt(mean)} / 5 · {b.band[band(result.domains[d].sum, 24)]}
                  </span>
                </div>
                <div className="ac-track" aria-hidden="true">
                  <div className="ac-fill" style={{ width: pos(mean) }} />
                  <div className="ac-mid" />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="ac-small" style={{ marginTop: 14 }}>
          {b.scale} {c.report.rawNote}
        </p>
      </section>

      <section className="ac-section">
        {DOMAINS.map((d) => {
          const dc = DOMAIN_CONTENT[d];
          const dom = result.domains[d];
          const where = band(dom.sum, 24);
          const mean = dom.sum / 24;
          return (
            <article className="card ac-area" key={d}>
              <div className="ac-area-head">
                <h3 className="serif" style={{ fontSize: 20, margin: 0 }}>
                  {dc.name[locale]}
                </h3>
                <span className="ac-bar-val">
                  {fmt(mean)} / 5 · {b.raw} {dom.sum} / 120
                </span>
              </div>
              <p className="ac-p" style={{ color: "var(--muted)" }}>
                {dc.about[locale]}
              </p>
              <p className="ac-p">
                <b>{b.band[where]}.</b> {dc[where][locale]}
              </p>

              {where === "middle" ? (
                <details className="ac-details">
                  <summary>{b.bothEnds}</summary>
                  <Ends dc={dc} locale={locale} show="both" />
                </details>
              ) : (
                <Ends dc={dc} locale={locale} show={where} />
              )}

              <p className="ac-tag" style={{ marginTop: 18 }}>
                {b.facetsH}
              </p>
              <ul className="ac-facets">
                {dc.facets.map((f, i) => {
                  const fm = dom.facets[i] / 4;
                  return (
                    <li key={f.official}>
                      <div className="ac-bar-top" style={{ fontSize: 14 }}>
                        <span className="ac-bar-name">{f.name[locale]}</span>
                        <span className="ac-bar-val">{fmt(fm)} / 5</span>
                      </div>
                      <div className="ac-track" data-thin="true" aria-hidden="true">
                        <div className="ac-fill" style={{ width: pos(fm) }} />
                        <div className="ac-mid" />
                      </div>
                      <div className="ac-facet-about">{f.about[locale]}</div>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </section>

      <NextSteps title={b.nextH} items={b.next} />
    </>
  );
}

function Ends({
  dc,
  locale,
  show,
}: {
  dc: (typeof DOMAIN_CONTENT)[BigFiveDomain];
  locale: Locale;
  show: "lower" | "higher" | "both";
}) {
  const b = ac(locale).bigfive;
  const block = (end: "lower" | "higher") => (
    <div className="ac-two" key={end}>
      <div>
        <p className="ac-tag">
          {b.strengthH}
          {show === "both" ? ` · ${end === "lower" ? b.lowerEnd : b.higherEnd}` : ""}
        </p>
        <p className="ac-p" style={{ fontSize: 15 }}>
          {(end === "lower" ? dc.lowerStrength : dc.higherStrength)[locale]}
        </p>
      </div>
      <div>
        <p className="ac-tag">{b.watchH}</p>
        <p className="ac-p" style={{ fontSize: 15 }}>
          {(end === "lower" ? dc.lowerWatch : dc.higherWatch)[locale]}
        </p>
      </div>
    </div>
  );
  return <>{show === "both" ? [block("lower"), block("higher")] : block(show)}</>;
}

/* ---------- reasoning practice ---------- */

function Reasoning({ result, locale }: { result: ReasoningResult; locale: Locale }) {
  const c = ac(locale);
  const r = c.reasoning;
  const byId = new Map(result.items.map((i) => [i.id, i]));

  return (
    <>
      <section className="ac-section">
        <div className="ac-note" data-tone="warn" style={{ marginBottom: 18 }}>
          {r.warning}
        </div>
        <div className="ac-tiles">
          {REASONING_AREAS.map((a) => (
            <div className="card ac-tile" key={a}>
              <div className="ac-tag">{AREA_LABEL[a][locale]}</div>
              <div className="ac-tile-big">
                {result.areas[a].correct}{" "}
                <small>
                  {r.of} {result.areas[a].total} {r.solved}
                </small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ac-section">
        <h2 className="serif ac-h2">{r.reviewH}</h2>
        {REASONING_ITEMS.map((item, n) => {
          const got = byId.get(item.id);
          const key = REASONING_KEY[item.id];
          const opts = item.options[locale];
          const ok = Boolean(got?.correct);
          return (
            <article className="card ac-q" key={item.id}>
              <div className="ac-area-head" style={{ marginBottom: 0 }}>
                <span className="ac-tag" style={{ margin: 0 }}>
                  {n + 1} · {AREA_LABEL[item.area][locale]}
                </span>
                <span className="ac-mark" data-ok={ok ? "true" : undefined}>
                  {ok ? r.correct : r.incorrect}
                </span>
              </div>
              <p className="ac-q-text">{item.text[locale]}</p>
              <p className="ac-q-line">
                {r.yours}: <b>{got && got.chosen !== null ? opts[got.chosen] : r.skipped}</b>
              </p>
              {!ok && (
                <p className="ac-q-line">
                  {r.right}: <b>{opts[key.answer]}</b>
                </p>
              )}
              <p className="ac-q-why">{key.why[locale]}</p>
            </article>
          );
        })}
      </section>

      <NextSteps title={r.nextH} items={r.next} />
    </>
  );
}

function NextSteps({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="ac-section">
      <h2 className="serif ac-h2">{title}</h2>
      <ul className="ac-list">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </section>
  );
}
