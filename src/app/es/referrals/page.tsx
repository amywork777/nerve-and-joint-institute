import PracticeGuides from "@/components/PracticeGuides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("referrals", "/referrals", "es");

export default function Page() {
  return <PracticeGuides es={true} library={false} />;
}
