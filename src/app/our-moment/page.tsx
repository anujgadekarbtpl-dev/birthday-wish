"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Images, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";
import { ChapterNav } from "@/components/ChapterNav";
import { ExploreGalleryModal } from "@/components/ExploreGalleryModal";
import { JOURNEY_MILESTONES, Milestone } from "@/data/journey";

const PATH_BADGE_COLORS = [
  "bg-[#FEF3C7] text-[#B45309]",
  "bg-[#E0F2FE] text-[#0369A1]",
  "bg-[#EDE9FE] text-[#6D28D9]",
  "bg-[#FFE4E6] text-[#BE123C]",
];

export default function OurMomentPage() {
  const [selected, setSelected] = useState<Milestone | null>(null);

  return (
    <main className="relative min-h-screen px-4 sm:px-6 py-8 sm:py-14 pb-24 flex flex-col items-center overflow-x-hidden">
      <RomanticBackground />
      <ChapterNav />

      <div className="max-w-4xl w-full text-center">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D97706] font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            Chapter III • Our Moment
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#2D1B2E]">
            One Picture, A Thousand Feelings.
          </h1>
        </motion.div>

        {/* Glassy Centerpiece Hero Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto mt-8 sm:mt-10 max-w-2xl rounded-3xl glass-photo p-3 sm:p-4"
        >
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[4/3] bg-white/40 group">
            <motion.img
              src="/images/our-moment.jpg"
              alt="Our Special Moment"
              animate={{ scale: [1, 1.045, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/25" />
            <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#2D1B2E] backdrop-blur-md shadow">
              <Heart className="h-3.5 w-3.5 fill-[#E11D48] text-[#E11D48]" />
              <span>Our Favourite Frame</span>
            </div>
          </div>
          <p className="mt-4 mb-2 font-editorial italic text-base sm:text-xl text-[#4A3041]">
            &ldquo;Not just a photograph, but one of my favourite little pieces of happiness.&rdquo;
          </p>
        </motion.div>

        {/* Multi-Path Glassy Photo Gallery */}
        <section className="mt-16 sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-8 sm:mb-10"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D97706] font-semibold">
              Every Step Along The Way
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl text-[#2D1B2E]">
              A Frame From Each Path We Walked
            </h2>
            <p className="mt-2 font-editorial italic text-base sm:text-lg text-[#5C4352]">
              Tap any memory — or Explore More for the full animated gallery
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 text-left">
            {JOURNEY_MILESTONES.map((path, idx) => {
              const hasGallery = Boolean(path.gallery && path.gallery.length > 1);
              return (
                <motion.div
                  key={path.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.985 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  onClick={() => setSelected(path)}
                  className="group relative cursor-pointer rounded-3xl glass-photo p-3 sm:p-3.5 text-left transition-all duration-300 hover:border-white"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-white/40">
                    <img
                      src={path.image}
                      alt={path.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/25" />
                    <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider shadow-sm ${PATH_BADGE_COLORS[idx % PATH_BADGE_COLORS.length]}`}>
                      Path 0{idx + 1} • {path.date}
                    </span>
                    {hasGallery && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold text-[#2D1B2E] shadow">
                        <Images className="h-3 w-3 text-[#E11D48]" />
                        {path.gallery!.length} Photos
                      </span>
                    )}
                  </div>

                  <div className="px-1.5 pt-4 pb-1 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#2D1B2E] group-hover:text-[#E11D48] transition-colors">
                        {path.title}
                      </h3>
                      <p className="mt-1 font-editorial italic text-base sm:text-lg text-[#5C4352]">
                        {path.caption}
                      </p>
                    </div>

                    {hasGallery && (
                      <span className="shrink-0 rounded-full bg-[#E11D48] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-white shadow transition-transform group-hover:scale-105">
                        Explore More →
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Birthday Finale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mt-16 sm:mt-20 space-y-4 max-w-2xl mx-auto"
        >
          <p className="font-editorial text-lg sm:text-2xl text-[#4A3041]">
            Nehaa, no matter how many pages I create, no website could ever contain everything I feel for you.
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2D1B2E]">
            Happy Birthday, My Bubuuuu ❤️
          </h2>
          <p className="font-script text-4xl text-[#E11D48]">Forever your Anuj.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 sm:mt-14 max-w-2xl mx-auto rounded-3xl glass-premium p-6 sm:p-8"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFE4E6] shadow-inner"
          >
            <Heart className="h-6 w-6 fill-[#E11D48] text-[#E11D48]" />
          </motion.div>
          <p className="font-editorial text-lg sm:text-xl leading-relaxed text-[#2D1B2E]">
            Some stories are written in books.
            <br />
            Ours is written in little moments.
            <br />
            And I hope we keep writing ours together. ❤️
          </p>
        </motion.div>
      </div>

      <ExploreGalleryModal milestone={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
