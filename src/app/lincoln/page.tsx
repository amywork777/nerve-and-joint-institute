import LincolnOffice from "@/components/LincolnOffice";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("lincoln", "/lincoln", "en");

export default function Page() {
  return <LincolnOffice es={false} />;
}
