import MedicalLibrary from "@/components/MedicalLibrary";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("library", "/library", "en");

export default function Page() {
  return <MedicalLibrary es={false} />;
}
