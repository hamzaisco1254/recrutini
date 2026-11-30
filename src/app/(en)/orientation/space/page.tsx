import SpacePage, { spaceMetadata } from "@/components/pages/SpacePage";

export const dynamic = "force-dynamic";
export const metadata = spaceMetadata("en");

export default function Page(props: { searchParams: Promise<{ e?: string }> }) {
  return <SpacePage locale="en" searchParams={props.searchParams} />;
}
