import { redirect } from "next/navigation";
import { LetterView } from "@/components/LetterView";
import { LETTER_PARAGRAPHS } from "@/data/letter";
import { isUnlockedServer } from "@/lib/unlock";

export const dynamic = "force-dynamic";

export default function LetterPage() {
  if (!isUnlockedServer()) {
    redirect("/");
  }

  return <LetterView paragraphs={LETTER_PARAGRAPHS} />;
}
