"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Sparkles } from "lucide-react";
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
    offset: ["start 75%", "end 80%"],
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
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#7DD3FC]">
            <Sparkles className="h-3.5 w-3.5" />
            Chapter II • Our Timeline
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#F8FBFF]">
            Every Love Story Has Its Own Timeline
          </h1>
          <p className="mt-3 font-editorial italic text-lg sm:text-2xl text-[#E0F2FE]/85">
            And ours started in a way neither of us expected...
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative">
          {/* Background guide rail */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-white/15" />
          {/* Scroll-animated sky-to-royal-blue progress line */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6]"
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
          className="mt-12 sm:mt-16 text-center max-w-2xl mx-auto"
        >
          <blockquote className="font-serif italic text-xl sm:text-3xl text-[#F8FBFF] leading-snug">
            &ldquo;Who knew that two random people in 2023 would become each other&apos;s favourite story?&rdquo;
          </blockquote>
          <Link
            href="/our-moment"
            className="relative mt-8 sm:mt-10 inline-flex min-h-[48px] items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] px-7 sm:px-8 py-3.5 text-sm font-semibold tracking-wide text-[#07142B] shadow-[0_10px_30px_rgba(56,189,248,0.35)] transition-transform hover:scale-105"
          >
            <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer" />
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
