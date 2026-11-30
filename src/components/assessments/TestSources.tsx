import type { InstrumentMeta } from "@/assessments/types";

/**
 * What anyone may see of a test before it is opened for them: its scientific
 * sources. Licence pages are left out; they are not sources.
 */
export function TestSources({ meta, label }: { meta: InstrumentMeta; label: string }) {
  const sources = meta.references.filter((r) => !/licen[cs]e/i.test(r.text));
  if (sources.length === 0) return null;
  return (
    <details className="ts">
      <summary>
        {label} <span className="ts-n">{sources.length}</span>
      </summary>
      <ul>
        {sources.map((r) => (
          <li key={r.text}>
            {r.text}{" "}
            {r.url && (
              <a href={r.url} target="_blank" rel="noreferrer">
                {r.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}
