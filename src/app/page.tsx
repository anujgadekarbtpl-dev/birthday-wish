import { redirect } from "next/navigation";
import { CountdownGate } from "@/components/CountdownGate";
import { isUnlockedServer, UNLOCK_AT_MS } from "@/lib/unlock";

export const dynamic = "force-dynamic";

export default function Home() {
  if (isUnlockedServer()) {
    redirect("/login");
  }

  return <CountdownGate serverNowMs={Date.now()} unlockAtMs={UNLOCK_AT_MS} />;
}
