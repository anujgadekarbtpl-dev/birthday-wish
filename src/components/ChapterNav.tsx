"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, Mail } from "lucide-react";

const CHAPTERS = [
  { href: "/letter", label: "The Letter", shortLabel: "Letter", icon: Mail },
  { href: "/journey", label: "Our Journey", shortLabel: "Journey", icon: Heart },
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
            className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap ${
              active ? "text-white" : "text-blue-100/80 hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId="activeChapterPill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-[#F43F5E] shadow-[0_4px_16px_rgba(244,63,94,0.45)] -z-10"
              />
            )}
            <Icon className={`h-3.5 w-3.5 shrink-0 ${active ? "text-white" : "text-[#FCD34D]"}`} />
            <span className="hidden xs:inline sm:inline">{ch.label}</span>
            <span className="xs:hidden sm:hidden">{ch.shortLabel}</span>
          </Link>
        );
      })}
    </motion.nav>
  );
}
