import PracticeGuides from "@/components/PracticeGuides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("referrals", "/referrals", "en");

export default function Page() {
  return <PracticeGuides es={false} library={false} />;
}
