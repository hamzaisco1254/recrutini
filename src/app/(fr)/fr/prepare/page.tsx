import PreparePage, { prepareMetadata } from "@/components/pages/PreparePage";

export const metadata = prepareMetadata("fr");

export default function Page() {
  return <PreparePage locale="fr" />;
}
