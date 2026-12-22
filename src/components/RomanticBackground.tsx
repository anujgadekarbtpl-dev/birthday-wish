"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Petal {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: number;
  blur: string;
  opacity: number;
  color: string;
}

interface Sparkle {
  id: number;
  left: string;
  top: string;
  duration: string;
  delay: string;
  size: number;
  color: string;
}

const HEART_COLORS = ["#FB7185", "#F43F5E", "#FCD34D"];
const SPARKLE_COLORS = ["#FFFFFF", "#BAE6FD", "#FDE68A"];

export function RomanticBackground() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    setPetals(
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        duration: `${12 + Math.random() * 12}s`,
        delay: `${Math.random() * 10}s`,
        size: 9 + Math.random() * 10,
        blur: i % 3 === 0 ? "blur-[1px]" : "",
        opacity: 0.3 + Math.random() * 0.3,
        color: HEART_COLORS[i % HEART_COLORS.length],
      }))
    );

    setSparkles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: `${2 + Math.random() * 3}s`,
        delay: `${Math.random() * 4}s`,
        size: 2.5 + Math.random() * 3.5,
        color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Classic Royal Blue Gradient with Specular Depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A192F] via-[#123066] to-[#1D4ED8]/70" />

      {/* Glossy Radial Light Blooms for Royal Blue Shine */}
      <motion.div
        animate={{
          x: [0, 45, -20, 0],
          y: [0, 35, -20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 w-[24rem] sm:w-[34rem] h-[24rem] sm:h-[34rem] rounded-full bg-[#38BDF8]/35 blur-[105px]"
      />
      <motion.div
        animate={{
          x: [0, -45, 25, 0],
          y: [0, -35, 25, 0],
          scale: [1, 1.15, 0.94, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-8rem] right-[-5rem] w-[26rem] sm:w-[36rem] h-[26rem] sm:h-[36rem] rounded-full bg-[#2563EB]/45 blur-[110px]"
      />
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, -25, 25, 0],
          opacity: [0.22, 0.4, 0.22],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[22rem] sm:w-[30rem] h-[22rem] sm:h-[30rem] rounded-full bg-[#93C5FD]/25 blur-[100px]"
      />

      {/* Twinkling Diamond & Gold Stardust */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            animationDuration: s.duration,
            animationDelay: s.delay,
            boxShadow: `0 0 12px ${s.color}`,
          }}
        />
      ))}

      {/* Floating Ruby-Rose & Gold Love Signs */}
      {petals.map((p) => (
        <svg
          key={p.id}
          className={`absolute -top-10 animate-petal ${p.blur}`}
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            color: p.color,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
}
