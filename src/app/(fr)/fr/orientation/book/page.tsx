import OrientationBookPage, { orientationBookMetadata } from "@/components/pages/OrientationBookPage";

export const dynamic = "force-dynamic";
export const metadata = orientationBookMetadata("fr");

export default function Page() {
  return <OrientationBookPage locale="fr" />;
}
