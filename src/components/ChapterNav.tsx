"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, Mail, Sparkles } from "lucide-react";

const CHAPTERS = [
  { href: "/letter", label: "The Letter", shortLabel: "Letter", icon: Mail },
  { href: "/journey", label: "Our Journey", shortLabel: "Journey", icon: Heart },
  { href: "/our-moment", label: "Our Moment", shortLabel: "Moment", icon: Sparkles },
];

export function ChapterNav() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      aria-label="Story chapters"
      className="sticky top-3 sm:top-4 z-40 mx-auto mb-7 sm:mb-9 flex w-fit max-w-[94vw] items-center gap-1 rounded-full glass-premium p-1 sm:p-1.5"
    >
      {CHAPTERS.map((ch) => {
        const active = pathname === ch.href;
        const Icon = ch.icon;
        return (
          <Link
            key={ch.href}
            href={ch.href}
            className={`relative flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-wide transition-colors whitespace-nowrap ${
              active ? "text-white" : "text-[#4A3041]/80 hover:text-[#2D1B2E]"
            }`}
          >
            {active && (
              <motion.span
                layoutId="activeChapterPill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-[#E11D48] shadow-[0_4px_14px_rgba(225,29,72,0.35)] -z-10"
              />
            )}
            <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? "text-white" : "text-[#D97706]"}`} />
            <span className="hidden xs:inline sm:inline">{ch.label}</span>
            <span className="xs:hidden sm:hidden">{ch.shortLabel}</span>
          </Link>
        );
      })}
    </motion.nav>
  );
}
