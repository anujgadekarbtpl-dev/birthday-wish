"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Sparkles, X } from "lucide-react";

interface Particle {
  startX: number;
  startY: number;
  startR: number;
  targetX: number;
  targetY: number;
  targetR: number;
  delay: number;
}

interface TargetDot {
  x: number;
  y: number;
  r: number;
}

interface DotMatrixPortraitModalProps {
  isOpen: boolean;
  onClose: () => void;
  autoStart?: boolean;
}

type StagePhase =
  | "idle"
  | "loading"
  | "portrait"
  | "hold_portrait"
  | "birthday"
  | "hold_birthday"
  | "text"
  | "hold_text"
  | "rose"
  | "complete"
  | "error";

const PORTRAIT_SRC = "/images/portrait.jpg";

function buildTextTargets(
  width: number,
  height: number,
  step: number,
  line1: string,
  line2: string,
  scaleFactor = 1
): TargetDot[] {
  const cols = Math.floor(width / step);
  const rows = Math.floor(height / step);
  const off = document.createElement("canvas");
  off.width = width;
  off.height = height;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const drawFittedLine = (text: string, y: number, targetSize: number) => {
    let size = targetSize;
    ctx.font = `800 ${size}px "DM Sans", Arial, Helvetica, sans-serif`;
    const maxLineWidth = width * 0.88;
    const measured = ctx.measureText(text).width;
    if (measured > maxLineWidth && measured > 0) {
      size = Math.floor(size * (maxLineWidth / measured));
      ctx.font = `800 ${size}px "DM Sans", Arial, Helvetica, sans-serif`;
    }
    ctx.fillText(text, width / 2, y);
  };

  const baseSize = Math.floor(Math.min(width * 0.16, height * 0.18) * scaleFactor);
  drawFittedLine(line1, height * 0.41, baseSize);
  drawFittedLine(line2, height * 0.59, Math.floor(baseSize * 1.05));

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const dots: TargetDot[] = [];
  const maxR = step * 0.46;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = Math.floor((col + 0.5) * step);
      const cy = Math.floor((row + 0.5) * step);

      // 3x3 neighborhood sample so no letter stroke is missed between grid cells
      let sum = 0;
      let count = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const px = Math.max(0, Math.min(width - 1, cx + dx));
          const py = Math.max(0, Math.min(height - 1, cy + dy));
          sum += imgData[(py * width + px) * 4];
          count++;
        }
      }

      const lum = sum / (count * 255);
      if (lum > 0.15) {
        dots.push({
          x: (col + 0.5) * step,
          y: (row + 0.5) * step,
          r: Math.max(step * 0.24, Math.min(1, lum * 1.15) * maxR),
        });
      }
    }
  }
  return dots;
}

function buildRoseTargets(width: number, height: number, step: number): TargetDot[] {
  const cols = Math.floor(width / step);
  const rows = Math.floor(height / step);
  const off = document.createElement("canvas");
  off.width = width;
  off.height = height;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  const cx = width * 0.5;
  const cy = height * 0.36;
  const scale = Math.min(width, height) * 0.0046;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Bright, clearly visible stem
  ctx.strokeStyle = "#DCDCDC";
  ctx.lineWidth = 7.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.quadraticCurveTo(-8, 85, 3, 138);
  ctx.stroke();

  // Small thorns on stem
  ctx.fillStyle = "#FFFFFF";
  const drawThorn = (tx: number, ty: number, dir: number) => {
    ctx.beginPath();
    ctx.moveTo(tx, ty - 4);
    ctx.lineTo(tx + dir * 10, ty);
    ctx.lineTo(tx, ty + 4);
    ctx.closePath();
    ctx.fill();
  };
  drawThorn(-3, 72, -1);
  drawThorn(2, 108, 1);

  // Shaded leaves with dark central vein for crisp halftone contrast
  const drawLeaf = (lx: number, ly: number, rot: number) => {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    const lg = ctx.createLinearGradient(-44, 0, 0, 0);
    lg.addColorStop(0, "#FFFFFF");
    lg.addColorStop(0.6, "#C8C8C8");
    lg.addColorStop(1, "#707070");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -20, -48, 0);
    ctx.quadraticCurveTo(-22, 20, 0, 0);
    ctx.fill();

    // Central vein
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(-42, 0);
    ctx.stroke();
    ctx.restore();
  };
  drawLeaf(-3, 82, -0.35);
  drawLeaf(2, 102, 2.75);

  // Calyx sepals at base of bloom
  ctx.fillStyle = "#CFCFCF";
  [-0.55, 0, 0.55].forEach((ang) => {
    ctx.save();
    ctx.translate(0, 32);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(-6, 0);
    ctx.lineTo(0, 18);
    ctx.lineTo(6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Layered rose petals with dark edges + bright rims so every petal is visible
  const petalLayers = [
    { count: 6, dist: 30, rx: 28, ry: 21 },
    { count: 5, dist: 21, rx: 23, ry: 17 },
    { count: 5, dist: 13, rx: 17, ry: 13 },
    { count: 4, dist: 6, rx: 11, ry: 9 },
  ];

  petalLayers.forEach((layer, lIdx) => {
    for (let i = 0; i < layer.count; i++) {
      const angle = (i / layer.count) * Math.PI * 2 + lIdx * 0.48;
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(0, -layer.dist);
      const grad = ctx.createRadialGradient(0, 5, 2, 0, -5, layer.rx);
      grad.addColorStop(0, "#4A4A4A");
      grad.addColorStop(0.55, "#DCDCDC");
      grad.addColorStop(0.9, "#FFFFFF");
      grad.addColorStop(1, "#909090");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, layer.rx, layer.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  });

  // Crisp spiral center bud
  const centerGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 12);
  centerGrad.addColorStop(0, "#FFFFFF");
  centerGrad.addColorStop(0.65, "#B0B0B0");
  centerGrad.addColorStop(1, "#222222");
  ctx.fillStyle = centerGrad;
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  const imgData = ctx.getImageData(0, 0, width, height).data;
  const dots: TargetDot[] = [];
  const maxR = step * 0.47;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const px = Math.min(width - 1, Math.floor((col + 0.5) * step));
      const py = Math.min(height - 1, Math.floor((row + 0.5) * step));
      const idx = (py * width + px) * 4;
      const lum = imgData[idx] / 255;
      if (lum > 0.1) {
        dots.push({
          x: (col + 0.5) * step,
          y: (row + 0.5) * step,
          r: Math.max(0.75, lum * maxR),
        });
      }
    }
  }
  return dots;
}

export function DotMatrixPortraitModal({
  isOpen,
  onClose,
  autoStart = true,
}: DotMatrixPortraitModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number; step: number }>({
    width: 480,
    height: 600,
    dpr: 1,
    step: 5,
  });

  const [phase, setPhase] = useState<StagePhase>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const drawFrame = useCallback((elapsedMs: number, durationMs: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    const { width, height, dpr } = sizeRef.current;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#FFFFFF";
    const particles = particlesRef.current;
    const rawProgress = Math.min(1, elapsedMs / durationMs);
    let allDone = rawProgress >= 1;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const localT = Math.max(0, Math.min(1, (rawProgress - p.delay) / (1 - p.delay)));
      if (localT < 1) allDone = false;

      const ease =
        localT < 0.5
          ? 4 * localT * localT * localT
          : 1 - Math.pow(-2 * localT + 2, 3) / 2;
      const x = p.startX + (p.targetX - p.startX) * ease;
      const y = p.startY + (p.targetY - p.startY) * ease;
      const r = p.startR + (p.targetR - p.startR) * ease;

      if (r > 0.15) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    return allDone;
  }, []);

  const runMorphStage = useCallback(
    (
      nextTargets: TargetDot[],
      durationMs: number,
      maxDelay: number,
      stagePhase: StagePhase,
      onDone: () => void
    ) => {
      const { width, height } = sizeRef.current;
      const current = particlesRef.current;
      const count = Math.max(current.length, nextTargets.length);
      const morphed: Particle[] = [];

      // Shuffle target order slightly so morphing feels organic
      const shuffled = [...nextTargets].sort(() => Math.random() - 0.5);

      for (let i = 0; i < count; i++) {
        const prev = current[i];
        const sx = prev ? prev.targetX : Math.random() * width;
        const sy = prev ? prev.targetY : Math.random() * height;
        const sr = prev ? prev.targetR : 0.8;

        const target = shuffled[i];
        if (target) {
          morphed.push({
            startX: sx,
            startY: sy,
            startR: sr,
            targetX: target.x,
            targetY: target.y,
            targetR: target.r,
            delay: Math.random() * maxDelay,
          });
        } else {
          // Excess particles fade out smoothly
          morphed.push({
            startX: sx,
            startY: sy,
            startR: sr,
            targetX: sx + (Math.random() - 0.5) * 30,
            targetY: sy + (Math.random() - 0.5) * 30,
            targetR: 0,
            delay: Math.random() * (maxDelay * 0.6),
          });
        }
      }

      particlesRef.current = morphed;
      setPhase(stagePhase);
      const startTime = performance.now();

      const loop = (now: number) => {
        const done = drawFrame(now - startTime, durationMs);
        if (done) {
          drawFrame(durationMs, durationMs);
          rafRef.current = null;
          onDone();
        } else {
          rafRef.current = requestAnimationFrame(loop);
        }
      };

      rafRef.current = requestAnimationFrame(loop);
    },
    [drawFrame]
  );

  const startReveal = useCallback(() => {
    clearTimers();
    setPhase("loading");
    setErrorMsg("");

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = PORTRAIT_SRC;

    img.onload = () => {
      try {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxW = Math.min(vw * 0.9, 640);
        const maxH = Math.min(vh * 0.72, 680);

        const aspect = img.naturalWidth / img.naturalHeight || 0.8;
        let displayW = maxW;
        let displayH = displayW / aspect;
        if (displayH > maxH) {
          displayH = maxH;
          displayW = displayH * aspect;
        }

        displayW = Math.max(240, Math.floor(displayW));
        displayH = Math.max(240, Math.floor(displayH));

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const isMobile = vw < 640;
        const cols = isMobile ? 76 : 105;
        const step = displayW / cols;
        const rows = Math.floor(displayH / step);

        sizeRef.current = { width: displayW, height: displayH, dpr, step };

        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = Math.floor(displayW * dpr);
        canvas.height = Math.floor(displayH * dpr);
        canvas.style.width = `${displayW}px`;
        canvas.style.height = `${displayH}px`;

        const offscreen = document.createElement("canvas");
        offscreen.width = cols;
        offscreen.height = rows;
        const offCtx = offscreen.getContext("2d");
        if (!offCtx) {
          throw new Error("Could not initialize offscreen canvas context.");
        }

        offCtx.imageSmoothingEnabled = true;
        offCtx.imageSmoothingQuality = "high";
        offCtx.drawImage(img, 0, 0, cols, rows);
        const { data } = offCtx.getImageData(0, 0, cols, rows);

        let minLum = 1;
        let maxLum = 0;
        const lumGrid = new Float32Array(cols * rows);
        for (let i = 0; i < cols * rows; i++) {
          const idx = i * 4;
          const lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
          lumGrid[i] = lum;
          if (lum < minLum) minLum = lum;
          if (lum > maxLum) maxLum = lum;
        }
        const lumRange = Math.max(0.15, maxLum - minLum);

        const minRadius = Math.max(0.35, step * 0.06);
        const maxRadius = step * 0.47;
        const particles: Particle[] = [];

        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const rawLum = lumGrid[row * cols + col];
            const normalized = Math.max(0, Math.min(1, (rawLum - minLum) / lumRange));
            const sig = 1 / (1 + Math.exp(-7 * (normalized - 0.46)));

            const targetX = (col + 0.5) * step;
            const targetY = (row + 0.5) * step;
            const targetR = minRadius + sig * (maxRadius - minRadius);

            particles.push({
              startX: Math.random() * displayW,
              startY: Math.random() * displayH,
              startR: 1.2,
              targetX,
              targetY,
              targetR,
              delay: Math.random() * 0.55,
            });
          }
        }

        particlesRef.current = particles;
        setPhase("portrait");

        const portraitDurationMs = 16000;
        const startTime = performance.now();

        const loop = (now: number) => {
          const done = drawFrame(now - startTime, portraitDurationMs);
          if (done) {
            drawFrame(portraitDurationMs, portraitDurationMs);
            rafRef.current = null;
            setPhase("hold_portrait");

            // Wait 3 seconds on the completed pixel portrait
            timerRef.current = setTimeout(() => {
              const birthdayTargets = buildTextTargets(
                displayW,
                displayH,
                step,
                "Happy Birthday",
                "Sweetheart",
                0.85
              );
              // Fast morph into "Happy Birthday Sweetheart"
              runMorphStage(birthdayTargets, 1500, 0.18, "birthday", () => {
                setPhase("hold_birthday");

                // Wait 2.5 seconds, then fast morph into "Love uhh babe"
                timerRef.current = setTimeout(() => {
                  const textTargets = buildTextTargets(
                    displayW,
                    displayH,
                    step,
                    "Love uhh",
                    "babe",
                    1.15
                  );
                  runMorphStage(textTargets, 1400, 0.18, "text", () => {
                    setPhase("hold_text");

                    // Wait 2 seconds on "Love uhh babe", then morph into Rose
                    timerRef.current = setTimeout(() => {
                      const roseTargets = buildRoseTargets(displayW, displayH, step);
                      runMorphStage(roseTargets, 2400, 0.25, "rose", () => {
                        setPhase("complete");
                      });
                    }, 2000);
                  });
                }, 2500);
              });
            }, 3000);
          } else {
            rafRef.current = requestAnimationFrame(loop);
          }
        };

        rafRef.current = requestAnimationFrame(loop);
      } catch {
        setPhase("error");
        setErrorMsg("Unable to process portrait image.");
      }
    };

    img.onerror = () => {
      setPhase("error");
      setErrorMsg("Could not load /images/portrait.jpg.");
    };
  }, [clearTimers, drawFrame, runMorphStage]);

  useEffect(() => {
    if (!isOpen) {
      clearTimers();
      setPhase("idle");
      return;
    }

    if (autoStart) {
      const timer = setTimeout(() => {
        startReveal();
      }, 250);
      return () => {
        clearTimeout(timer);
        clearTimers();
      };
    }

    return () => clearTimers();
  }, [isOpen, autoStart, startReveal, clearTimers]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black p-4 sm:p-6"
        >
          {/* Minimal Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close portrait reveal"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:bg-white/15 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Canvas Container */}
          <div className="relative flex flex-col items-center justify-center">
            <canvas ref={canvasRef} className="block rounded-xl bg-black" />

            {phase === "idle" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <button
                  type="button"
                  onClick={startReveal}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-black shadow-[0_0_30px_rgba(255,255,255,0.25)] transition hover:scale-105"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Reveal the Portrait</span>
                </button>
              </div>
            )}

            {phase === "error" && (
              <p className="mt-4 text-sm text-white/75">{errorMsg}</p>
            )}
          </div>

          {/* Minimal Footer Controls */}
          <div className="mt-5 min-h-[44px] flex items-center justify-center gap-3">
            {phase === "portrait" && (
              <p className="text-xs uppercase tracking-[0.25em] text-white/55 animate-pulse">
                Forming Portrait...
              </p>
            )}

            {phase === "complete" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3"
              >
                <button
                  type="button"
                  onClick={startReveal}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-white/20 transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-black hover:bg-white/90 transition"
                >
                  <span>Continue →</span>
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
