import { redirect } from "next/navigation";
import { JourneyView } from "@/components/JourneyView";
import { JOURNEY_MILESTONES } from "@/data/journey";
import { isUnlockedServer } from "@/lib/unlock";

export const dynamic = "force-dynamic";

export default function JourneyPage() {
  if (!isUnlockedServer()) {
    redirect("/");
  }

  return <JourneyView milestones={JOURNEY_MILESTONES} />;
}
