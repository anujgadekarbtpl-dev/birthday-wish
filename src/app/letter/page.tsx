import { LetterView } from "@/components/LetterView";
import { LETTER_PARAGRAPHS } from "@/data/letter";

export default function LetterPage() {
  return <LetterView paragraphs={LETTER_PARAGRAPHS} />;
}
