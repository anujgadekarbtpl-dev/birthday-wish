"use client";
import { motion } from "framer-motion";
import { Flower2, Heart, HeartHandshake, Images, Sparkles } from "lucide-react";
import { Milestone } from "@/data/journey";

const ICON_MAP = {
  stars: Sparkles,
  flowers: Flower2,
  doubleHeart: HeartHandshake,
  mergedHeart: Heart,
};

const PATH_ACCENTS = [
  { badgeBg: "bg-[#FCD34D]/20 border-[#FCD34D]/50 text-[#FDE68A]", dot: "bg-[#FCD34D] text-[#0A192F]", ring: "border-[#FCD34D]" },
  { badgeBg: "bg-[#38BDF8]/20 border-[#38BDF8]/50 text-[#BAE6FD]", dot: "bg-[#38BDF8] text-[#0A192F]", ring: "border-[#38BDF8]" },
  { badgeBg: "bg-[#A78BFA]/20 border-[#A78BFA]/50 text-[#DDD6FE]", dot: "bg-[#A78BFA] text-[#0A192F]", ring: "border-[#A78BFA]" },
  { badgeBg: "bg-[#FB7185]/20 border-[#FB7185]/50 text-[#FECDD3]", dot: "bg-[#FB7185] text-white", ring: "border-[#FB7185]" },
];

interface TimelineNodeProps {
  milestone: Milestone;
  index: number;
  onExplore?: (milestone: Milestone) => void;
}

export function TimelineNode({ milestone, index, onExplore }: TimelineNodeProps) {
  const isLeft = index % 2 === 0;
  const Icon = ICON_MAP[milestone.icon];
  const accent = PATH_ACCENTS[index % PATH_ACCENTS.length];
  const hasGallery = Boolean(milestone.gallery && milestone.gallery.length > 1);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, y: 28 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: 0.05, ease: "easeOut" }}
      className={`relative pl-11 md:pl-0 flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-12 mb-12 sm:mb-20 ${
        isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Timeline Node Badge (visible on BOTH mobile left rail and desktop center rail) */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className={`flex absolute left-4 md:left-1/2 top-5 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full ${accent.dot} items-center justify-center ring-4 ring-white/25 shadow-lg z-10`}
      >
        <motion.span
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute inset-0 rounded-full border ${accent.ring}`}
        />
        <Icon className="h-4 w-4 relative z-10" />
      </motion.div>

      {/* Story Card */}
      <motion.div
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className={`w-full md:w-[45%] ${isLeft ? "md:text-left" : "md:text-right"}`}
      >
        <div className="group rounded-2xl glass-premium p-5 sm:p-6 transition-all duration-300 hover:border-white/55">
          <div className={`flex items-center gap-2 ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${accent.badgeBg}`}>
              {milestone.date}
            </span>
          </div>
          <h3 className="mt-3 font-serif text-xl sm:text-2xl text-white group-hover:text-[#FCD34D] transition-colors">
            {milestone.title}
          </h3>
          <p className="mt-2 font-editorial text-base sm:text-lg leading-relaxed text-blue-100/90">
            {milestone.description}
          </p>

          {hasGallery && onExplore && (
            <div className={`mt-4 flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onExplore(milestone)}
                className="relative inline-flex min-h-[40px] items-center gap-2 overflow-hidden rounded-full bg-[#F43F5E] hover:bg-[#E11D48] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_6px_20px_rgba(244,63,94,0.4)] transition-all"
              >
                <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer" />
                <Images className="h-3.5 w-3.5 relative z-10" />
                <span className="relative z-10">
                  Explore More ({milestone.gallery!.length} Photos) →
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Glossy Photo Bezel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="w-full md:w-[45%]"
      >
        <button
          type="button"
          onClick={() => onExplore?.(milestone)}
          className="w-full text-left rounded-2xl glass-photo p-2 sm:p-2.5 focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/70 cursor-pointer group"
        >
          <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-black/30">
            <img
              src={milestone.image}
              alt={milestone.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/25" />
            {hasGallery && (
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#0A192F]/80 border border-white/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                <Images className="h-3 w-3 text-[#FB7185]" />
                +{milestone.gallery!.length - 1} more
              </span>
            )}
          </div>
          <p className="mt-2.5 mb-0.5 text-center font-editorial italic text-sm text-blue-50/90">
            {milestone.caption}
          </p>
        </button>
      </motion.div>
    </motion.div>
  );
}
