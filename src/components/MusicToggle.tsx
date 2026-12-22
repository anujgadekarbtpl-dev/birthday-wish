"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause } from "lucide-react";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/our-song.mp3" loop preload="none" />
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggle}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex items-center gap-2 rounded-full glass-premium px-3.5 sm:px-4 py-2.5 text-sm text-[#2D1B2E] transition-colors hover:border-[#E11D48]/40"
      >
        {playing && (
          <span className="absolute inset-0 rounded-full border border-[#E11D48]/50 animate-ping pointer-events-none" />
        )}
        {playing ? (
          <Pause className="h-4 w-4 text-[#E11D48]" />
        ) : (
          <Music className="h-4 w-4 text-[#D97706]" />
        )}
        <span className="font-sans text-xs font-semibold tracking-wide">
          {playing ? "Playing" : "Our Song"}
        </span>
        {playing && (
          <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            {[0, 0.2, 0.4].map((delay, idx) => (
              <span
                key={idx}
                className="w-0.5 h-full bg-[#E11D48] rounded-full origin-bottom"
                style={{ animation: `eqBar 0.9s ease-in-out ${delay}s infinite` }}
              />
            ))}
          </span>
        )}
      </motion.button>
    </>
  );
}
