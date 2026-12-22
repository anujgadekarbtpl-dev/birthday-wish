"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";
import { TimelineNode } from "@/components/TimelineNode";
import { ChapterNav } from "@/components/ChapterNav";
import { ExploreGalleryModal } from "@/components/ExploreGalleryModal";
import { JOURNEY_MILESTONES, Milestone } from "@/data/journey";

export default function JourneyPage() {
  const [activeGallery, setActiveGallery] = useState<Milestone | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 85%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <main className="relative min-h-screen px-4 sm:px-6 py-8 sm:py-14 pb-24 overflow-x-hidden">
      <RomanticBackground />
      <ChapterNav />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D97706] font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            Chapter II • Our Story
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#2D1B2E]">
            Every Love Story Has Its Own Timeline
          </h1>
          <p className="mt-3 font-editorial italic text-lg sm:text-2xl text-[#5C4352]">
            And ours started in a way neither of us expected...
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative">
          {/* Background guide rail (left on mobile, center on desktop) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-[#E5D3C8]" />
          {/* Scroll-animated ruby progress line (visible on mobile & desktop) */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-[#E11D48] shadow-[0_0_10px_rgba(225,29,72,0.45)]"
          />

          {JOURNEY_MILESTONES.map((m, i) => (
            <TimelineNode
              key={m.id}
              milestone={m}
              index={i}
              onExplore={(milestone) => setActiveGallery(milestone)}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mt-10 sm:mt-16 text-center max-w-2xl mx-auto"
        >
          <Heart className="mx-auto mb-4 h-6 w-6 fill-[#E11D48] text-[#E11D48]" />
          <blockquote className="font-serif italic text-xl sm:text-3xl text-[#2D1B2E] leading-snug">
            &ldquo;Who knew that two random people in 2023 would become each other&apos;s favourite story?&rdquo;
          </blockquote>
          <Link
            href="/our-moment"
            className="relative mt-8 sm:mt-10 inline-flex min-h-[48px] items-center gap-2 overflow-hidden rounded-full bg-[#E11D48] hover:bg-[#BE123C] px-7 sm:px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_28px_rgba(225,29,72,0.32)] transition-transform hover:scale-105"
          >
            <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer" />
            <span className="relative z-10">One More Special Surprise →</span>
          </Link>
        </motion.div>
      </div>

      <ExploreGalleryModal
        milestone={activeGallery}
        onClose={() => setActiveGallery(null)}
      />
    </main>
  );
}
