import AssessmentReportPage from "@/components/pages/AssessmentReportPage";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your report", robots: { index: false, follow: false } };

export default function Page(props: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ share?: string; del?: string }>;
}) {
  return <AssessmentReportPage locale="en" params={props.params} searchParams={props.searchParams} />;
}
