import { INSTRUMENTS } from "@/assessments/registry";
import { REPORT_FIELDS, readReport, spaceOpen, spaceUrl } from "@/lib/orientation-space";
import { space } from "@/lib/space";
import { createSpaceLink, emailSpaceLink, saveOrientationReport, setApprovedTests } from "@/server/admin";
import CopyField from "./CopyField";
import { emailEnabled } from "@/lib/email";

type Order = {
  id: string;
  pack: string;
  payment: string;
  status: string;
  locale: string;
  spaceToken: string | null;
  approvedTests: string[];
  orientationReport: unknown;
};

const HINTS: Record<string, string> = {
  summary: "Two or three sentences the client will read first.",
  realSkills: "What the tests, the studies and the experience show they can already do.",
  requiredSkills: "What the career they want actually asks for.",
  gap: "What separates the two, in order of importance.",
  directions: "The directions you recommend, and why.",
  trainings: "Trainings, certifications or courses, with where to find them.",
  followUp: "Next steps, dates, and how you will follow up.",
};

/**
 * Everything the psychologist does on an orientation order: the client's
 * private space link, the tests open to them, and the final report.
 */
export default function OrientationAdmin({ order, sent, saved }: { order: Order; sent?: boolean; saved?: boolean }) {
  const paid = spaceOpen(order);
  const report = readReport(order.orientationReport);
  // Section titles in the language the client reads the report in.
  const labels = space(order.locale === "fr" ? "fr" : "en").sections;

  return (
    <>
      <section className="card pad-card" style={{ marginTop: 20 }} id="space">
        <h2 className="serif" style={{ fontSize: 22, margin: "0 0 6px" }}>
          Orientation space
        </h2>
        {!paid ? (
          <p className="adm-p">
            Mark the order <b>PAID</b> above: the client&apos;s private link is created and emailed to them at
            once. Until then nothing opens.
          </p>
        ) : order.spaceToken ? (
          <>
            <p className="adm-p">
              The client&apos;s private link. It opens their space: session, tests and final report. It was
              emailed to them when the order was marked paid; copy it for WhatsApp, or email it again. It works
              only while the order is paid.
            </p>
            {!emailEnabled && (
              <p className="adm-warn">
                Email is not set up on this site, so nothing was emailed: copy the link and send it yourself
                (WhatsApp, SMS). Set GMAIL_USER and GMAIL_APP_PASSWORD in Vercel to send emails automatically.
              </p>
            )}
            <CopyField value={spaceUrl(order.spaceToken)} />
            <form action={emailSpaceLink} style={{ marginTop: 12, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <input type="hidden" name="id" value={order.id} />
              <button className="btn btn-ghost btn-block-sm" disabled={!emailEnabled}>
                Email the link to the client
              </button>
              {sent && <span className="adm-ok">Sent.</span>}
            </form>
          </>
        ) : (
          <form action={createSpaceLink}>
            <input type="hidden" name="id" value={order.id} />
            <p className="adm-p">This order is paid but has no link yet.</p>
            <button className="btn btn-primary btn-block-sm">Create the private link</button>
          </form>
        )}
      </section>

      <section className="card pad-card" style={{ marginTop: 20 }}>
        <h2 className="serif" style={{ fontSize: 22, margin: "0 0 6px" }}>
          Psychotechnical tests
        </h2>
        <p className="adm-p">
          Ticked tests open in the client&apos;s space once the order is paid. When the order is marked paid with
          none ticked, all of them are opened; untick any you do not want.
        </p>
        <form action={setApprovedTests} style={{ display: "grid", gap: 10 }}>
          <input type="hidden" name="id" value={order.id} />
          {INSTRUMENTS.map((inst) => (
            <label key={inst.id} className="ac-check" style={{ alignItems: "center" }}>
              <input type="checkbox" name="tests" value={inst.id} defaultChecked={order.approvedTests.includes(inst.id)} />
              <span>
                <b>{inst.title.en}</b> · {inst.officialName}
              </span>
            </label>
          ))}
          <div style={{ marginTop: 6 }}>
            <button className="btn btn-primary btn-block-sm">Save tests</button>
          </div>
        </form>
      </section>

      <section className="card pad-card" style={{ marginTop: 20 }} id="report">
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <h2 className="serif" style={{ fontSize: 22, margin: 0 }}>
            Final orientation report
          </h2>
          <span className="badge" data-tone={report.published ? "confirmed" : "pending"}>
            {report.published ? "Published" : "Draft"}
          </span>
          {saved && <span className="adm-ok">Saved.</span>}
        </div>
        <p className="adm-p">
          Written in the client&apos;s language ({order.locale === "fr" ? "French" : "English"}). Shared
          assessment reports appear below this page. Tick <b>Publish</b> to show it in the client&apos;s space;
          the first time, they also get an email.
        </p>
        <form action={saveOrientationReport} style={{ display: "grid", gap: 16 }}>
          <input type="hidden" name="id" value={order.id} />
          {REPORT_FIELDS.map((f) => (
            <div key={f}>
              <label className="lbl" htmlFor={`rp-${f}`}>
                {labels[f]}
              </label>
              <textarea
                id={`rp-${f}`}
                name={f}
                className="field"
                rows={f === "summary" ? 3 : 4}
                defaultValue={report[f] ?? ""}
                placeholder={HINTS[f]}
              />
            </div>
          ))}
          <label className="ac-check">
            <input type="checkbox" name="published" defaultChecked={report.published} disabled={!paid} />
            <span>
              <b>Publish</b> in the client&apos;s space{!paid ? " (available once the order is paid)" : ""}
            </span>
          </label>
          <div>
            <button className="btn btn-primary btn-block-sm">Save the report</button>
          </div>
        </form>
      </section>
    </>
  );
}
