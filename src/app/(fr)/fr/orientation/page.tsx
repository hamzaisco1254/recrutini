import OrientationPage, { orientationMetadata } from "@/components/pages/OrientationPage";

export const metadata = orientationMetadata("fr");

export default function Page() {
  return <OrientationPage locale="fr" />;
}
