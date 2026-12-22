"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";
import { EnvelopeAnimation } from "@/components/EnvelopeAnimation";
import { ChapterNav } from "@/components/ChapterNav";
import { LETTER_PARAGRAPHS } from "@/data/letter";

export default function LetterPage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen px-4 sm:px-6 py-8 sm:py-14 pb-24 flex flex-col items-center overflow-x-hidden">
      <RomanticBackground />
      <ChapterNav />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl w-full text-center"
      >
        <p className="font-script text-3xl sm:text-5xl text-[#7DD3FC]">
          Finally, you&apos;re here, Bubaaa...
        </p>
        <p className="mt-3 font-editorial text-lg sm:text-2xl text-[#E0F2FE]/90 leading-relaxed">
          Today, the world celebrates you.
          <br />
          But I have my own little way of celebrating you.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mt-8 w-full flex justify-center"
          >
            <EnvelopeAnimation isOpen={opened} onOpen={() => setOpened(true)} />
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            initial={{ opacity: 0, y: 50, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, type: "spring", bounce: 0.22 }}
            className="relative mt-8 sm:mt-10 w-full max-w-2xl letter-glass rounded-3xl p-6 sm:p-12 overflow-hidden"
          >
            {/* Ice-blue corner flourishes */}
            <div className="pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 rounded-tl-xl border-t border-l border-[#7DD3FC]/55" />
            <div className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 rounded-tr-xl border-t border-r border-[#7DD3FC]/55" />
            <div className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 rounded-bl-xl border-b border-l border-[#7DD3FC]/55" />
            <div className="pointer-events-none absolute bottom-3.5 right-3.5 h-6 w-6 rounded-br-xl border-b border-r border-[#7DD3FC]/55" />

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-7 flex items-center justify-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#7DD3FC]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>23rd December • For Nehaa</span>
              <Sparkles className="h-3.5 w-3.5" />
            </motion.div>

            <div className="space-y-4 sm:space-y-5 font-editorial text-lg sm:text-xl leading-relaxed text-[#F0F7FF]/95">
              {LETTER_PARAGRAPHS.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: Math.min(idx * 0.06, 0.35), duration: 0.55 }}
                  className="whitespace-pre-line"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-10 pt-6 border-t border-white/15 text-center"
            >
              <p className="font-script text-3xl sm:text-4xl text-[#7DD3FC]">Forever yours, Anuj</p>
              <motion.div
                animate={{ scale: [1, 1.22, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="mt-3 inline-flex"
              >
                <Heart className="h-5 w-5 fill-[#7DD3FC] text-[#7DD3FC]" />
              </motion.div>
            </motion.div>

            <div className="mt-9 text-center">
              <Link
                href="/journey"
                className="relative inline-flex min-h-[46px] items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] px-7 sm:px-8 py-3.5 text-sm font-semibold tracking-wide text-[#07142B] shadow-[0_10px_28px_rgba(56,189,248,0.35)] transition-transform hover:scale-105"
              >
                <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer" />
                <span className="relative z-10">Let&apos;s Revisit Our Journey ♡</span>
              </Link>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </main>
  );
}
