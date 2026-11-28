import PreparePage, { prepareMetadata } from "@/components/pages/PreparePage";

export const metadata = prepareMetadata("en");

export default function Page() {
  return <PreparePage locale="en" />;
}
