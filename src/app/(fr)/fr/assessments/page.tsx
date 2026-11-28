import AssessmentCenterPage, { assessmentCenterMetadata } from "@/components/pages/AssessmentCenterPage";

export const dynamic = "force-dynamic";
export const metadata = assessmentCenterMetadata("fr");

export default function Page(props: { searchParams: Promise<{ e?: string; deleted?: string }> }) {
  return <AssessmentCenterPage locale="fr" searchParams={props.searchParams} />;
}
