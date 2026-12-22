"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, RotateCcw, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";
import { ChapterNav } from "@/components/ChapterNav";
import { DotMatrixPortraitModal } from "@/components/DotMatrixPortraitModal";

export function OurMomentView() {
  const [showPortrait, setShowPortrait] = useState(true);

  return (
    <main className="relative min-h-screen px-4 sm:px-6 py-8 sm:py-14 pb-24 flex flex-col items-center overflow-x-hidden">
      <RomanticBackground />
      <ChapterNav />

      <DotMatrixPortraitModal
        isOpen={showPortrait}
        onClose={() => setShowPortrait(false)}
        autoStart={true}
      />

      <div className="max-w-3xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#FCD34D] font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            One More Special Surprise
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-white">
            One Picture, A Thousand Feelings.
          </h1>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowPortrait(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-5 py-2.5 text-xs font-semibold tracking-wide text-white hover:bg-white/25 transition"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#FCD34D]" />
              <span>Replay Portrait Reveal</span>
            </button>
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-wide text-blue-100 hover:bg-white/20 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Our Journey</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto mt-8 sm:mt-10 max-w-2xl rounded-3xl glass-photo p-3 sm:p-4"
        >
          <div className="relative overflow-hidden rounded-2xl aspect-[4/5] sm:aspect-[4/3] bg-black/30 group">
            <motion.img
              src="/images/our-moment.jpg"
              alt="Our Special Moment"
              animate={{ scale: [1, 1.045, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/25" />
            <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-[#0A192F]/75 border border-white/25 px-3 py-1 text-xs font-medium text-white backdrop-blur-md shadow">
              <Heart className="h-3.5 w-3.5 fill-[#FB7185] text-[#FB7185]" />
              <span>Our Favourite Frame</span>
            </div>
          </div>
          <p className="mt-4 mb-2 font-editorial italic text-base sm:text-xl text-blue-50/90">
            &ldquo;Not just a photograph, but one of my favourite little pieces of happiness.&rdquo;
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mt-14 sm:mt-16 space-y-4 max-w-2xl mx-auto"
        >
          <p className="font-editorial text-lg sm:text-2xl text-blue-100/90">
            Nehaa, no matter how many pages I create, no website could ever contain everything I feel for you.
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white inline-flex flex-wrap items-center justify-center gap-2.5">
            <span>Happy Birthday, My Bubuuuu</span>
            <Heart className="h-7 w-7 fill-[#FB7185] text-[#FB7185]" />
          </h2>
          <p className="font-script text-4xl text-[#FCD34D]">Forever your Anuj.</p>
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
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FB7185]/20 border border-[#FB7185]/50 shadow-inner"
          >
            <Heart className="h-6 w-6 fill-[#FB7185] text-[#FB7185]" />
          </motion.div>
          <p className="font-editorial text-lg sm:text-xl leading-relaxed text-blue-50">
            Some stories are written in books.
            <br />
            Ours is written in little moments.
            <br />
            <span className="inline-flex items-center justify-center gap-1.5">
              <span>And I hope we keep writing ours together.</span>
              <Heart className="h-4 w-4 fill-[#FB7185] text-[#FB7185] inline" />
            </span>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
