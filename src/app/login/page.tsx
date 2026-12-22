import { redirect } from "next/navigation";
import { LoginView } from "@/components/LoginView";
import { isUnlockedServer } from "@/lib/unlock";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  if (!isUnlockedServer()) {
    redirect("/");
  }

  return <LoginView />;
}
