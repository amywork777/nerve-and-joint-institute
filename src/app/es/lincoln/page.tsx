import LincolnOffice from "@/components/LincolnOffice";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("lincoln", "/lincoln", "es");

export default function Page() {
  return <LincolnOffice es={true} />;
}
