import { redirect } from "next/navigation";
import { OurMomentView } from "@/components/OurMomentView";
import { isUnlockedServer } from "@/lib/unlock";

export const dynamic = "force-dynamic";

export default function OurMomentPage() {
  if (!isUnlockedServer()) {
    redirect("/");
  }

  return <OurMomentView />;
}
