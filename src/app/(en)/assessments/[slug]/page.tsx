import AssessmentInfoPage, { assessmentInfoMetadata } from "@/components/pages/AssessmentInfoPage";

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  return assessmentInfoMetadata("en", (await props.params).slug);
}

export default function Page(props: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ e?: string }>;
}) {
  return <AssessmentInfoPage locale="en" params={props.params} searchParams={props.searchParams} />;
}
