"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Heart, Lock, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";

interface CountdownGateProps {
  serverNowMs: number;
  unlockAtMs: number;
}

function pad(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

export function CountdownGate({ serverNowMs, unlockAtMs }: CountdownGateProps) {
  const router = useRouter();
  const mountPerfRef = useRef<number>(typeof performance !== "undefined" ? performance.now() : 0);
  const [remainingMs, setRemainingMs] = useState<number>(() =>
    Math.max(0, unlockAtMs - serverNowMs)
  );
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    mountPerfRef.current = performance.now();

    const tick = () => {
      const elapsed = performance.now() - mountPerfRef.current;
      const approxServerNow = serverNowMs + elapsed;
      const left = Math.max(0, unlockAtMs - approxServerNow);
      setRemainingMs(left);
      if (left <= 0) {
        router.refresh();
      }
    };

    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [serverNowMs, unlockAtMs, router]);

  const totalSec = Math.ceil(remainingMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  const totalHours = days * 24 + hours;

  const handleLockedClick = () => {
    if (remainingMs <= 0) {
      router.refresh();
      return;
    }
    setNudge(true);
    setTimeout(() => setNudge(false), 700);
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 pb-20 overflow-x-hidden">
      <RomanticBackground />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={
          nudge
            ? { x: [-8, 8, -6, 6, 0], opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: nudge ? 0.4 : 0.75, ease: "easeOut" }}
        className="relative w-full max-w-lg rounded-3xl glass-premium p-6 sm:p-10 text-center overflow-hidden"
      >
        {/* Champagne Gold Corner Accents */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 rounded-tl-xl border-t border-l border-[#FCD34D]/60" />
        <div className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 rounded-tr-xl border-t border-r border-[#FCD34D]/60" />
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 rounded-bl-xl border-b border-l border-[#FCD34D]/60" />
        <div className="pointer-events-none absolute bottom-3.5 right-3.5 h-6 w-6 rounded-br-xl border-b border-r border-[#FCD34D]/60" />

        {/* Pulsing Lock Emblem */}
        <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center">
          <motion.span
            animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.1, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-[#38BDF8]"
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/15 border border-white/35 backdrop-blur-md shadow-inner">
            <Lock className="h-6 w-6 text-[#FCD34D]" />
          </div>
        </div>

        <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#FCD34D] font-semibold">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          23rd December • 12:00 AM
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
        </p>

        <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl text-white">
          Almost Time, My Bubuuuu
        </h1>

        <p className="mt-2 font-editorial italic text-base sm:text-lg text-blue-100/85">
          Your birthday surprise is sealed until midnight. No peeking before 12:00 AM!
        </p>

        {/* Live Countdown Boxes */}
        <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
          {[
            { label: "Hours", value: pad(totalHours) },
            { label: "Minutes", value: pad(minutes) },
            { label: "Seconds", value: pad(seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl glass-photo py-4 px-2 flex flex-col items-center justify-center"
            >
              <span className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white tabular-nums">
                {unit.value}
              </span>
              <span className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#FCD34D] font-semibold">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100/85">
          <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
          <span>
            Wait for {pad(totalHours)} hrs, {pad(minutes)} mins, {pad(seconds)} secs
          </span>
        </p>

        <div className="mt-7">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLockedClick}
            className="relative w-full min-h-[48px] overflow-hidden rounded-full bg-white/15 border border-white/30 py-3.5 px-6 text-sm font-semibold tracking-wide text-white shadow-lg transition hover:bg-white/20"
          >
            <span className="inline-flex items-center gap-2">
              <Heart className="h-4 w-4 fill-[#FB7185] text-[#FB7185]" />
              <span>Locked Until 12:00 AM • 23 Dec</span>
            </span>
          </motion.button>
        </div>

        <AnimatePresence>
          {nudge && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 text-xs text-[#FCD34D]"
            >
              Nice try, engineer 😉 Wait for 12:00 AM IST!
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}
