import AssessmentSessionPage from "@/components/pages/AssessmentSessionPage";

export const dynamic = "force-dynamic";
export const metadata = { title: "Votre évaluation", robots: { index: false, follow: false } };

export default function Page(props: { params: Promise<{ code: string }> }) {
  return <AssessmentSessionPage locale="fr" params={props.params} />;
}
