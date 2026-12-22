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

interface TimelineNodeProps {
  milestone: Milestone;
  index: number;
  onExplore?: (milestone: Milestone) => void;
}

export function TimelineNode({ milestone, index, onExplore }: TimelineNodeProps) {
  const isLeft = index % 2 === 0;
  const Icon = ICON_MAP[milestone.icon];
  const hasGallery = Boolean(milestone.gallery && milestone.gallery.length > 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: 0.06, ease: "easeOut" }}
      className={`relative flex flex-col md:flex-row items-center gap-5 md:gap-12 mb-14 sm:mb-20 ${
        isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Center timeline node badge */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-[#7DD3FC] to-[#3B82F6] text-[#07142B] items-center justify-center ring-4 ring-white/20 shadow-[0_0_20px_rgba(56,189,248,0.5)] z-10"
      >
        <Icon className="h-4 w-4" />
      </motion.div>

      {/* Story Card */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className={`w-full md:w-[45%] ${isLeft ? "md:text-left" : "md:text-right"}`}
      >
        <div className="group rounded-2xl glass-premium p-5 sm:p-6 transition-all duration-300 hover:border-[#7DD3FC]/55">
          <div className={`flex items-center gap-2 ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8]/15 border border-[#7DD3FC]/40 px-3 py-1 text-[11px] font-medium tracking-wider text-[#BAE6FD] uppercase">
              <Icon className="h-3 w-3 md:hidden" />
              {milestone.date}
            </span>
          </div>
          <h3 className="mt-3 font-serif text-2xl text-[#F8FBFF] group-hover:text-[#7DD3FC] transition-colors">
            {milestone.title}
          </h3>
          <p className="mt-2 font-editorial text-base sm:text-lg leading-relaxed text-[#E0F2FE]/85">
            {milestone.description}
          </p>

          {hasGallery && onExplore && (
            <div className={`mt-4 flex ${isLeft ? "md:justify-start" : "md:justify-end"}`}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onExplore(milestone)}
                className="relative inline-flex min-h-[40px] items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#7DD3FC] to-[#38BDF8] px-4 py-2 text-xs font-semibold tracking-wide text-[#07142B] shadow-[0_6px_20px_rgba(56,189,248,0.35)] transition-shadow hover:shadow-[0_8px_24px_rgba(56,189,248,0.5)]"
              >
                <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer" />
                <Images className="h-3.5 w-3.5 relative z-10" />
                <span className="relative z-10">
                  Explore More ({milestone.gallery!.length} Photos) →
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Glassy Photo Bezel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.02 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="w-full md:w-[45%]"
      >
        <button
          type="button"
          onClick={() => onExplore?.(milestone)}
          className="w-full text-left rounded-2xl glass-photo p-2.5 focus:outline-none focus:ring-2 focus:ring-[#7DD3FC]/70 cursor-pointer group"
        >
          <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-[#07142B]/40">
            <img
              src={milestone.image}
              alt={milestone.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07142B]/35 via-transparent to-white/20" />
            {hasGallery && (
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#07142B]/70 border border-[#7DD3FC]/40 px-2.5 py-1 text-[11px] font-medium text-[#F0F7FF] backdrop-blur-md">
                <Images className="h-3 w-3 text-[#7DD3FC]" />
                +{milestone.gallery!.length - 1} more
              </span>
            )}
          </div>
          <p className="mt-2.5 mb-0.5 text-center font-editorial italic text-sm text-[#E0F2FE]/90">
            {milestone.caption}
          </p>
        </button>
      </motion.div>
    </motion.div>
  );
}
