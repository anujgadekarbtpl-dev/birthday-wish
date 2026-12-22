"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Pause, Play, Sparkles, X } from "lucide-react";
import { Milestone } from "@/data/journey";

interface ExploreGalleryModalProps {
  milestone: Milestone | null;
  onClose: () => void;
}

export function ExploreGalleryModal({ milestone, onClose }: ExploreGalleryModalProps) {
  const photos = milestone?.gallery && milestone.gallery.length > 0
    ? milestone.gallery
    : milestone
    ? [milestone.image]
    : [];

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    setIndex(0);
    setDirection(1);
    setAutoPlay(true);
  }, [milestone?.id]);

  useEffect(() => {
    if (!milestone || !autoPlay || photos.length <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % photos.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [milestone, autoPlay, photos.length]);

  useEffect(() => {
    if (!milestone) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setDirection(1);
        setIndex((prev) => (prev + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        setDirection(-1);
        setIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [milestone, photos.length, onClose]);

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(nextIdx);
  };

  const step = (dir: 1 | -1) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + photos.length) % photos.length);
  };

  return (
    <AnimatePresence>
      {milestone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040D1E]/80 p-3 sm:p-6 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl letter-glass p-4 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-white/15">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                  <Sparkles className="h-3 w-3" />
                  {milestone.date} • {photos.length} {photos.length === 1 ? "Memory" : "Memories"}
                </span>
                <h3 className="mt-1 font-serif text-xl sm:text-3xl text-[#F8FBFF]">
                  {milestone.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {photos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setAutoPlay((v) => !v)}
                    aria-label={autoPlay ? "Pause slideshow" : "Play slideshow"}
                    className="flex items-center gap-1.5 rounded-full border border-[#7DD3FC]/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-[#F8FBFF] hover:bg-white/20 transition"
                  >
                    {autoPlay ? (
                      <Pause className="h-3.5 w-3.5 text-[#7DD3FC]" />
                    ) : (
                      <Play className="h-3.5 w-3.5 text-[#7DD3FC]" />
                    )}
                    <span className="hidden sm:inline">{autoPlay ? "Auto" : "Paused"}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close gallery"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7DD3FC]/30 bg-white/10 text-[#F8FBFF] hover:bg-white/20 transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main Animated Stage */}
            <div className="relative mt-4 overflow-hidden rounded-2xl glass-photo aspect-[4/3] sm:aspect-[16/10]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={photos[index]}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 45, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -direction * 45, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={photos[index]}
                    alt={`${milestone.title} memory ${index + 1}`}
                    className="w-full h-full object-contain bg-[#061226]/70"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Progress bar when autoplaying */}
              {autoPlay && photos.length > 1 && (
                <motion.div
                  key={`progress-${index}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.6, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] z-20"
                />
              )}

              {/* Counter pill */}
              <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full bg-[#07142B]/70 border border-[#7DD3FC]/35 px-3 py-1 text-xs font-medium text-[#F8FBFF] backdrop-blur-md shadow">
                <Heart className="h-3 w-3 fill-[#7DD3FC] text-[#7DD3FC]" />
                <span>
                  {index + 1} / {photos.length}
                </span>
              </div>

              {/* Prev / Next arrows */}
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photo"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#07142B]/70 border border-white/25 text-[#F8FBFF] shadow-lg backdrop-blur-md hover:bg-[#0E2954] hover:scale-105 transition"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photo"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#07142B]/70 border border-white/25 text-[#F8FBFF] shadow-lg backdrop-blur-md hover:bg-[#0E2954] hover:scale-105 transition"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <p className="mt-3 text-center font-editorial italic text-sm sm:text-lg text-[#E0F2FE]/90">
              {milestone.caption}
            </p>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="mt-4 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-1">
                {photos.map((src, idx) => {
                  const active = idx === index;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={`relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        active
                          ? "border-[#7DD3FC] scale-105 shadow-[0_0_15px_rgba(56,189,248,0.45)]"
                          : "border-white/15 opacity-55 hover:opacity-95"
                      }`}
                    >
                      <img src={src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                      {active && (
                        <motion.span
                          layoutId="activeGalleryThumb"
                          className="absolute inset-0 ring-2 ring-white/70 rounded-xl pointer-events-none"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
