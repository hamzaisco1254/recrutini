import OrientationPage, { orientationMetadata } from "@/components/pages/OrientationPage";

export const metadata = orientationMetadata("en");

export default function Page() {
  return <OrientationPage locale="en" />;
}
