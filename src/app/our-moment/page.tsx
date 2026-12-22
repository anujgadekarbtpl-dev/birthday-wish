"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Images, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";
import { ChapterNav } from "@/components/ChapterNav";
import { ExploreGalleryModal } from "@/components/ExploreGalleryModal";
import { JOURNEY_MILESTONES, Milestone } from "@/data/journey";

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
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#7DD3FC]">
            <Sparkles className="h-3.5 w-3.5" />
            Chapter III • Our Moment
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#F8FBFF]">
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
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[4/3] bg-[#07142B]/40 group">
            <motion.img
              src="/images/our-moment.jpg"
              alt="Our Special Moment"
              animate={{ scale: [1, 1.045, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07142B]/35 via-transparent to-white/20" />
            <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#07142B]/70 border border-[#7DD3FC]/40 px-3 py-1 text-xs font-medium text-[#F8FBFF] backdrop-blur-md shadow">
              <Heart className="h-3.5 w-3.5 fill-[#7DD3FC] text-[#7DD3FC]" />
              <span>Our Favourite Frame</span>
            </div>
          </div>
          <p className="mt-4 mb-2 font-editorial italic text-base sm:text-xl text-[#E0F2FE]/90">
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
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#7DD3FC]">
              Every Step Along The Way
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl text-[#F8FBFF]">
              A Frame From Each Path We Walked
            </h2>
            <p className="mt-2 font-editorial italic text-base sm:text-lg text-[#E0F2FE]/80">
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
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                  onClick={() => setSelected(path)}
                  className="group relative cursor-pointer rounded-3xl glass-photo p-3 sm:p-3.5 text-left transition-all duration-300 hover:border-[#7DD3FC]/70"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-[#07142B]/40">
                    <img
                      src={path.image}
                      alt={path.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07142B]/45 via-transparent to-white/20" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#07142B]/70 border border-white/25 px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#F8FBFF] backdrop-blur-md">
                      Path 0{idx + 1} • {path.date}
                    </span>
                    {hasGallery && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#38BDF8]/90 px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold text-[#07142B] shadow backdrop-blur-sm">
                        <Images className="h-3 w-3" />
                        {path.gallery!.length} Photos
                      </span>
                    )}
                  </div>

                  <div className="px-1.5 pt-4 pb-1 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#F8FBFF] group-hover:text-[#7DD3FC] transition-colors">
                        {path.title}
                      </h3>
                      <p className="mt-1 font-editorial italic text-base sm:text-lg text-[#E0F2FE]/85">
                        {path.caption}
                      </p>
                    </div>

                    {hasGallery && (
                      <span className="shrink-0 rounded-full bg-gradient-to-r from-[#7DD3FC] to-[#38BDF8] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#07142B] shadow transition-transform group-hover:scale-105">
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
          <p className="font-editorial text-lg sm:text-2xl text-[#E0F2FE]/90">
            Nehaa, no matter how many pages I create, no website could ever contain everything I feel for you.
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F8FBFF]">
            Happy Birthday, My Bubuuuu ❤️
          </h2>
          <p className="font-script text-4xl text-[#7DD3FC]">Forever your Anuj.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 sm:mt-14 max-w-2xl mx-auto rounded-3xl glass-premium p-6 sm:p-8"
        >
          <motion.div
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#38BDF8]/15 border border-[#7DD3FC]/40 shadow-inner"
          >
            <Heart className="h-6 w-6 fill-[#7DD3FC] text-[#7DD3FC]" />
          </motion.div>
          <p className="font-editorial text-lg sm:text-xl leading-relaxed text-[#F0F7FF]">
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
