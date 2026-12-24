import MedicalLibrary from "@/components/MedicalLibrary";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("library", "/library", "es");

export default function Page() {
  return <MedicalLibrary es={true} />;
}
