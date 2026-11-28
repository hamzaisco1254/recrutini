import { redirect } from "next/navigation";
import AssessShell from "@/components/assessments/AssessShell";
import Runner from "@/components/assessments/Runner";
import { prisma } from "@/lib/db";
import { canOpenAssessment } from "@/lib/assess-access";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { normalizeCode } from "@/assessments/code";
import { cleanAnswers, publicForm } from "@/assessments/engine";
import { instrumentById } from "@/assessments/registry";
import { ac } from "@/assessments/copy";

/**
 * The sitting itself. Opens only in a browser that holds the pass for this
 * code; anyone else is sent to the hub, where the code can be typed in.
 */
export default async function AssessmentSessionPage({
  locale,
  params,
}: {
  locale: Locale;
  params: Promise<{ code: string }>;
}) {
  const { code: raw } = await params;
  const code = normalizeCode(decodeURIComponent(raw));
  const hub = localePath(locale, "/assessments?e=code#mine");
  if (!code || !(await canOpenAssessment(code))) redirect(hub);

  const session = await prisma.assessmentSession
    .findUnique({ where: { code }, select: { instrument: true, status: true, answers: true, locale: true } })
    .catch(() => null);
  if (!session) redirect(hub);
  if (session.status === "COMPLETED") redirect(localePath(locale, `/assessments/report/${code}`));

  const meta = instrumentById(session.instrument);
  if (!meta) redirect(hub);

  // Items are shown in the language the sitting was started in, whatever the
  // language of the page: switching mid-way would mix two versions of the
  // instrument in one result.
  const itemLocale: Locale = isLocale(session.locale) ? session.locale : locale;
  const form = publicForm(meta.id, itemLocale);

  return (
    <AssessShell locale={locale} narrow quiet>
      <Runner
        code={code}
        // The interface follows the page; the instrument (prompt, instructions,
        // items) stays in the language the sitting was started in.
        locale={locale}
        title={meta.title[locale]}
        langNote={itemLocale !== locale && !meta.languages.includes(locale) ? ac(locale).run.langNote : undefined}
        notice={meta.attribution?.[locale]}
        noticeHref={meta.modifications ? localePath(locale, `/assessments/${meta.slug}#modifications`) : undefined}
        noticeLabel={meta.modifications ? ac(locale).info.modsH : undefined}
        prompt={meta.prompt?.[itemLocale]}
        instructions={meta.instructions[itemLocale]}
        items={form.items}
        scale={form.scale}
        initialAnswers={cleanAnswers(meta.id, session.answers)}
        requireAll={meta.requireAll}
      />
    </AssessShell>
  );
}
