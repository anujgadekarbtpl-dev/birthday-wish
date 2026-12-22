"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Heart, Lock, Sparkles } from "lucide-react";
import { RomanticBackground } from "@/components/RomanticBackground";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === "neha.anuj@love.com" && password === "2312") {
      setError(false);
      setUnlocking(true);
      setTimeout(() => {
        router.push("/letter");
      }, 950);
    } else {
      setError(true);
      setTimeout(() => setError(false), 600);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 pb-20 overflow-x-hidden">
      <RomanticBackground />

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={
          error
            ? { x: [-10, 10, -8, 8, 0], opacity: 1, y: 0, scale: 1 }
            : unlocking
            ? { opacity: 0, scale: 1.05, y: -12 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{ duration: unlocking ? 0.7 : 0.75, ease: "easeOut" }}
        className="relative w-full max-w-md rounded-3xl glass-premium p-6 sm:p-10 text-center overflow-hidden"
      >
        {/* Ice-blue corner accents */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 rounded-tl-xl border-t border-l border-[#7DD3FC]/55" />
        <div className="pointer-events-none absolute top-3.5 right-3.5 h-6 w-6 rounded-tr-xl border-t border-r border-[#7DD3FC]/55" />
        <div className="pointer-events-none absolute bottom-3.5 left-3.5 h-6 w-6 rounded-bl-xl border-b border-l border-[#7DD3FC]/55" />
        <div className="pointer-events-none absolute bottom-3.5 right-3.5 h-6 w-6 rounded-br-xl border-b border-r border-[#7DD3FC]/55" />

        {/* Animated Emblem */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 18 }}
          className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center"
        >
          <motion.span
            animate={{ scale: [1, 1.3, 1], opacity: [0.45, 0.12, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full bg-[#38BDF8]"
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-[#7DD3FC] border border-[#7DD3FC]/45 backdrop-blur-md shadow-inner">
            <AnimatePresence mode="wait">
              {unlocking ? (
                <motion.div
                  key="heart"
                  initial={{ scale: 0.5, rotate: -20 }}
                  animate={{ scale: 1.15, rotate: 0 }}
                  transition={{ type: "spring" }}
                >
                  <Heart className="h-6 w-6 fill-[#7DD3FC] text-[#7DD3FC]" />
                </motion.div>
              ) : (
                <motion.div key="lock">
                  <Lock className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#7DD3FC]"
        >
          <Sparkles className="h-3 w-3 shrink-0" />
          A little world, made just for you
          <Sparkles className="h-3 w-3 shrink-0" />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-2.5 font-serif text-3xl sm:text-4xl text-[#F8FBFF]"
        >
          Welcome, My Bubuuuu
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-2 font-editorial italic text-base sm:text-lg text-[#E0F2FE]/80"
        >
          Some surprises are meant only for one special person.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          onSubmit={handleSubmit}
          className="mt-7 sm:mt-8 space-y-5 text-left"
        >
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#BAE6FD]/80 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="neha.anuj@love.com"
              className="w-full min-h-[46px] rounded-xl border border-[#BAE6FD]/25 bg-white/[0.08] px-4 py-3 text-sm text-[#F8FBFF] placeholder:text-[#BAE6FD]/40 outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/30 transition-all"
            />
          </div>
          <div className="relative">
            <label className="block text-xs uppercase tracking-wider text-[#BAE6FD]/80 mb-1.5">
              Password
            </label>
            <input
              type={showPw ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••"
              className="w-full min-h-[46px] rounded-xl border border-[#BAE6FD]/25 bg-white/[0.08] px-4 py-3 pr-11 text-sm text-[#F8FBFF] placeholder:text-[#BAE6FD]/40 outline-none focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/30 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-9 p-1 text-[#BAE6FD]/70 hover:text-white transition-colors"
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center text-xs text-sky-200"
              >
                Oops! That doesn&apos;t seem right, try again Bubaaa.
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={unlocking}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-full min-h-[48px] overflow-hidden rounded-full bg-gradient-to-r from-[#7DD3FC] via-[#38BDF8] to-[#3B82F6] py-3.5 text-sm font-semibold tracking-wide text-[#07142B] shadow-[0_10px_30px_rgba(56,189,248,0.35)] transition-shadow hover:shadow-[0_14px_38px_rgba(56,189,248,0.55)] disabled:opacity-80"
          >
            <span className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer" />
            <span className="relative z-10">
              {unlocking ? "Opening Your World ♡" : "Unlock My Little World ♡"}
            </span>
          </motion.button>
        </motion.form>

        <p className="mt-5 text-[11px] text-[#BAE6FD]/50">
          Note: Frontend-only check for a personal surprise, not production authentication.
        </p>
      </motion.div>
    </main>
  );
}
