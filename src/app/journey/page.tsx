import { JourneyView } from "@/components/JourneyView";
import { JOURNEY_MILESTONES } from "@/data/journey";

export default function JourneyPage() {
  return <JourneyView milestones={JOURNEY_MILESTONES} />;
}
