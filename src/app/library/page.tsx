import PracticeGuides from "@/components/PracticeGuides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("library", "/library", "en");

export default function Page() {
  return <PracticeGuides es={false} library={true} />;
}
