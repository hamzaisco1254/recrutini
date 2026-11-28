import AssessmentCenterPage, { assessmentCenterMetadata } from "@/components/pages/AssessmentCenterPage";

export const dynamic = "force-dynamic";
export const metadata = assessmentCenterMetadata("en");

export default function Page(props: { searchParams: Promise<{ e?: string; deleted?: string }> }) {
  return <AssessmentCenterPage locale="en" searchParams={props.searchParams} />;
}
