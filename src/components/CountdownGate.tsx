"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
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

  useEffect(() => {
    mountPerfRef.current = performance.now();

    const tick = () => {
      const elapsed = performance.now() - mountPerfRef.current;
      const left = Math.max(0, unlockAtMs - (serverNowMs + elapsed));
      setRemainingMs(left);
      if (left <= 0) {
        router.replace("/login");
      }
    };

    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [serverNowMs, unlockAtMs, router]);

  const totalSec = Math.ceil(remainingMs / 1000);
  const totalHours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return (
    <main className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 pb-20 overflow-x-hidden">
      <RomanticBackground />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative w-full max-w-md rounded-3xl glass-premium p-8 sm:p-10 text-center overflow-hidden"
      >
        <div className="pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 rounded-tl-xl border-t border-l border-[#FCD34D]/60" />
        <div className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 rounded-tr-xl border-t border-r border-[#FCD34D]/60" />
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 rounded-bl-xl border-b border-l border-[#FCD34D]/60" />
        <div className="pointer-events-none absolute bottom-3.5 right-3.5 h-6 w-6 rounded-br-xl border-b border-r border-[#FCD34D]/60" />

        {/* Lock Icon */}
        <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center">
          <motion.span
            animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0.1, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-[#38BDF8]"
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/15 border border-white/35 backdrop-blur-md shadow-inner">
            <Lock className="h-6 w-6 text-[#FCD34D]" />
          </div>
        </div>

        <p className="text-xs uppercase tracking-[0.25em] text-[#FCD34D] font-semibold">
          Opening in
        </p>

        {/* Live Timer */}
        <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
          {[
            { label: "Hrs", value: pad(totalHours) },
            { label: "Mins", value: pad(minutes) },
            { label: "Secs", value: pad(seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl glass-photo py-4 px-2 flex flex-col items-center justify-center"
            >
              <span className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white tabular-nums">
                {unit.value}
              </span>
              <span className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-blue-100/80 font-semibold">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
