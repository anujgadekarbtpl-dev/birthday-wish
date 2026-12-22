"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface Props {
  isOpen: boolean;
  onOpen: () => void;
}

const BURST_PARTICLES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  const dist = 80 + (i % 3) * 32;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 20,
    rotate: (i % 2 === 0 ? 1 : -1) * (90 + i * 20),
    isHeart: i % 2 === 0,
  };
});

export function EnvelopeAnimation({ isOpen, onOpen }: Props) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening || isOpen) return;
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 950);
  };

  const active = isOpen || opening;

  return (
    <div className="flex flex-col items-center justify-center py-6 sm:py-8">
      <motion.div
        animate={
          active
            ? { y: -6, scale: 1.03 }
            : { y: [0, -10, 0], rotate: [0, -0.6, 0.6, 0] }
        }
        transition={
          active
            ? { duration: 0.6, ease: "easeOut" }
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
        whileHover={active ? undefined : { scale: 1.04 }}
        whileTap={active ? undefined : { scale: 0.98 }}
        style={{ perspective: 1200 }}
        className="relative w-[min(86vw,23rem)] h-48 sm:h-60 cursor-pointer group"
        onClick={handleOpen}
      >
        {/* Warm Sunset Ambient Aura */}
        <motion.div
          animate={{ opacity: active ? 0.95 : [0.5, 0.85, 0.5] }}
          transition={{ duration: 3, repeat: active ? 0 : Infinity, ease: "easeInOut" }}
          className="absolute -inset-4 rounded-3xl bg-[#FDBA74]/40 blur-2xl pointer-events-none"
        />

        {/* Radial celebration burst on open */}
        <AnimatePresence>
          {opening &&
            BURST_PARTICLES.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: 0,
                  x: p.x,
                  y: p.y,
                  scale: 1.15,
                  rotate: p.rotate,
                }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none"
              >
                {p.isHeart ? (
                  <Heart className="h-4 w-4 fill-[#E11D48] text-[#E11D48]" />
                ) : (
                  <Sparkles className="h-4 w-4 text-[#D97706]" />
                )}
              </motion.div>
            ))}
        </AnimatePresence>

        {/* Warm Apricot-Cream Envelope Back */}
        <div className="absolute inset-0 rounded-2xl bg-[#FAD4C0] border border-white/80 shadow-2xl" />

        {/* Rising Letter Card */}
        <motion.div
          animate={{
            y: active ? -105 : 0,
            scale: active ? 1.03 : 1,
          }}
          transition={{ delay: active ? 0.2 : 0, duration: 0.85, type: "spring", bounce: 0.28 }}
          className="absolute left-4 right-4 top-3 bottom-3 rounded-xl bg-white border border-[#FDBA74]/50 shadow-xl flex flex-col items-center justify-center p-4 z-10"
        >
          <Sparkles className="h-4 w-4 text-[#D97706] mb-1" />
          <p className="font-script text-2xl sm:text-3xl text-[#2D1B2E] text-center">
            For My Bubaaa...
          </p>
          <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#E11D48]">
            23rd December
          </span>
        </motion.div>

        {/* Frosted White Glass Bottom Pocket */}
        <div
          className="absolute inset-0 rounded-2xl bg-white/65 border-t border-white/90 backdrop-blur-md z-20"
          style={{ clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
        />

        {/* 3D Animated Top Flap */}
        <motion.div
          animate={{ rotateX: active ? 180 : 0 }}
          transition={{ duration: 0.65, ease: "easeInOut" }}
          style={{ transformOrigin: "top center", clipPath: "polygon(0 0, 50% 58%, 100% 0)" }}
          className="absolute inset-0 rounded-t-2xl bg-[#FCE3D5] border-b border-white/80 z-30"
        />

        {/* Ruby-Red Wax Seal */}
        <AnimatePresence>
          {!active && (
            <motion.div
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.35 }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.92 }}
              className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#E11D48] text-white shadow-[0_8px_24px_rgba(225,29,72,0.45)] ring-4 ring-white/80"
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1], opacity: [0.65, 0, 0.65] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-[#FB7185]"
              />
              <Heart className="h-5 w-5 fill-white text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-8 font-editorial italic text-base sm:text-lg text-[#5C4352]"
      >
        A letter for my favourite person
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleOpen}
        disabled={active}
        className="relative mt-4 min-h-[46px] overflow-hidden rounded-full bg-[#E11D48] hover:bg-[#BE123C] px-8 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_10px_28px_rgba(225,29,72,0.32)] transition-all disabled:opacity-75"
      >
        <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-shimmer" />
        <span className="relative z-10">
          {opening ? "Unsealing Your Letter..." : "Open Your Letter ♡"}
        </span>
      </motion.button>
    </div>
  );
}
