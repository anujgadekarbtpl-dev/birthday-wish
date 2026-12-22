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
  | "exit_portrait"
  | "birthday"
  | "hold_birthday"
  | "text"
  | "hold_text"
  | "ummaaa"
  | "hold_ummaaa"
  | "heart"
  | "complete"
  | "error";

const PORTRAIT_SRC = "/images/portrait.jpg";

function buildSingleLineTargets(
  boxW: number,
  boxH: number,
  offsetX: number,
  offsetY: number,
  step: number,
  text: string
): TargetDot[] {
  const cols = Math.floor(boxW / step);
  const rows = Math.floor(boxH / step);
  const off = document.createElement("canvas");
  off.width = boxW;
  off.height = boxH;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, boxW, boxH);
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let size = Math.floor(Math.min(boxW * 0.19, boxH * 0.22));
  ctx.font = `italic 800 ${size}px Georgia, "Playfair Display", serif`;
  const maxW = boxW * 0.86;
  const measured = ctx.measureText(text).width;
  if (measured > maxW && measured > 0) {
    size = Math.floor(size * (maxW / measured));
    ctx.font = `italic 800 ${size}px Georgia, "Playfair Display", serif`;
  }
  ctx.fillText(text, boxW / 2, boxH * 0.5);

  const imgData = ctx.getImageData(0, 0, boxW, boxH).data;
  const dots: TargetDot[] = [];
  const maxR = step * 0.46;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = Math.floor((col + 0.5) * step);
      const cy = Math.floor((row + 0.5) * step);
      let sum = 0;
      let count = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const px = Math.max(0, Math.min(boxW - 1, cx + dx));
          const py = Math.max(0, Math.min(boxH - 1, cy + dy));
          sum += imgData[(py * boxW + px) * 4];
          count++;
        }
      }
      const lum = sum / (count * 255);
      if (lum > 0.15) {
        dots.push({
          x: offsetX + (col + 0.5) * step,
          y: offsetY + (row + 0.5) * step,
          r: Math.max(step * 0.24, Math.min(1, lum * 1.15) * maxR),
        });
      }
    }
  }
  return dots;
}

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

function buildHeartTargets(
  boxW: number,
  boxH: number,
  offsetX: number,
  offsetY: number,
  step: number
): TargetDot[] {
  const cols = Math.floor(boxW / step);
  const rows = Math.floor(boxH / step);
  const off = document.createElement("canvas");
  off.width = boxW;
  off.height = boxH;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, boxW, boxH);

  const cx = boxW * 0.5;
  const cy = boxH * 0.48;
  // Small, crisp, iconic love heart
  const s = Math.min(boxW, boxH) * 0.19;

  ctx.save();
  ctx.translate(cx, cy);

  const grad = ctx.createRadialGradient(-s * 0.25, -s * 0.25, s * 0.08, 0, 0, s * 1.35);
  grad.addColorStop(0, "#FFFFFF");
  grad.addColorStop(0.6, "#EBEBEB");
  grad.addColorStop(1, "#9E9E9E");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.85);
  ctx.bezierCurveTo(-s * 1.35, s * 0.1, -s * 1.15, -s * 0.95, 0, -s * 0.32);
  ctx.bezierCurveTo(s * 1.15, -s * 0.95, s * 1.35, s * 0.1, 0, s * 0.85);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  const imgData = ctx.getImageData(0, 0, boxW, boxH).data;
  const dots: TargetDot[] = [];
  const maxR = step * 0.47;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const px = Math.min(boxW - 1, Math.floor((col + 0.5) * step));
      const py = Math.min(boxH - 1, Math.floor((row + 0.5) * step));
      const idx = (py * boxW + px) * 4;
      const lum = imgData[idx] / 255;
      if (lum > 0.1) {
        dots.push({
          x: offsetX + (col + 0.5) * step,
          y: offsetY + (row + 0.5) * step,
          r: Math.max(0.9, lum * maxR),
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

      // Fast launch out of bottom point with smooth settle at target
      const ease = 1 - Math.pow(1 - localT, 2.4);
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
        const isMobile = vw < 640;

        // Full-screen canvas so pixels rise from the very bottom edge of the screen
        const canvasW = vw;
        const canvasH = vh;

        // Centered portrait frame inside the full-screen canvas
        const maxBoxW = isMobile ? vw * 0.94 : Math.min(vw * 0.85, 640);
        const maxBoxH = isMobile ? vh * 0.78 : Math.min(vh * 0.78, 700);
        const aspect = img.naturalWidth / img.naturalHeight || 0.8;
        let boxW = maxBoxW;
        let boxH = boxW / aspect;
        if (boxH > maxBoxH) {
          boxH = maxBoxH;
          boxW = boxH * aspect;
        }

        boxW = Math.max(240, Math.floor(boxW));
        boxH = Math.max(240, Math.floor(boxH));
        const offsetX = Math.floor((canvasW - boxW) / 2);
        const offsetY = Math.floor((canvasH - boxH) / 2);

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cols = isMobile ? 76 : 105;
        const step = boxW / cols;
        const rows = Math.floor(boxH / step);

        sizeRef.current = { width: canvasW, height: canvasH, dpr, step };

        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = Math.floor(canvasW * dpr);
        canvas.height = Math.floor(canvasH * dpr);
        canvas.style.width = `${canvasW}px`;
        canvas.style.height = `${canvasH}px`;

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

            const targetX = offsetX + (col + 0.5) * step;
            const targetY = offsetY + (row + 0.5) * step;
            const targetR = minRadius + sig * (maxRadius - minRadius);

            particles.push({
              startX: canvasW * 0.5,
              startY: canvasH - 4,
              startR: 1.6,
              targetX,
              targetY,
              targetR,
              delay: Math.random() * 0.45,
            });
          }
        }

        particlesRef.current = particles;
        setPhase("portrait");

        const portraitDurationMs = 10500;
        const startTime = performance.now();

        const loop = (now: number) => {
          const done = drawFrame(now - startTime, portraitDurationMs);
          if (done) {
            drawFrame(portraitDurationMs, portraitDurationMs);
            rafRef.current = null;
            setPhase("hold_portrait");

            // Wait 3 seconds on the completed pixel portrait
            timerRef.current = setTimeout(() => {
              // 1) Portrait pixels fly one-by-one into a single top-center point & exit screen
              const exitParticles: Particle[] = particlesRef.current.map((p) => ({
                startX: p.targetX,
                startY: p.targetY,
                startR: p.targetR,
                targetX: canvasW * 0.5,
                targetY: -12,
                targetR: 0,
                delay: Math.random() * 0.45,
              }));
              particlesRef.current = exitParticles;
              setPhase("exit_portrait");

              const exitDurationMs = 1900;
              const exitStart = performance.now();

              const exitLoop = (nowExit: number) => {
                const exitDone = drawFrame(nowExit - exitStart, exitDurationMs);
                if (exitDone) {
                  drawFrame(exitDurationMs, exitDurationMs);
                  rafRef.current = null;

                  // 2) Fresh pixels rise from bottom-center point into "Happy Birthday Sweetheart"
                  const birthdayTargets = buildTextTargets(
                    boxW,
                    boxH,
                    step,
                    "Happy Birthday",
                    "Sweetheart",
                    0.85
                  ).map((d) => ({ x: offsetX + d.x, y: offsetY + d.y, r: d.r }));

                  particlesRef.current = birthdayTargets.map((target) => ({
                    startX: canvasW * 0.5,
                    startY: canvasH - 4,
                    startR: 1.6,
                    targetX: target.x,
                    targetY: target.y,
                    targetR: target.r,
                    delay: Math.random() * 0.3,
                  }));
                  setPhase("birthday");

                  const bdayDurationMs = 1700;
                  const bdayStart = performance.now();
                  const bdayLoop = (nowBday: number) => {
                    const bdayDone = drawFrame(nowBday - bdayStart, bdayDurationMs);
                    if (bdayDone) {
                      drawFrame(bdayDurationMs, bdayDurationMs);
                      rafRef.current = null;
                      setPhase("hold_birthday");

                      // 3) Wait 2.5s, then morph into "Love uhh babe"
                      timerRef.current = setTimeout(() => {
                        const textTargets = buildTextTargets(
                          boxW,
                          boxH,
                          step,
                          "Love uhh",
                          "babe",
                          1.15
                        ).map((d) => ({ x: offsetX + d.x, y: offsetY + d.y, r: d.r }));

                        runMorphStage(textTargets, 1300, 0.18, "text", () => {
                          setPhase("hold_text");

                          // 4) Wait 2s, then morph into "Ummaaa..."
                          timerRef.current = setTimeout(() => {
                            const ummaaaTargets = buildSingleLineTargets(
                              boxW,
                              boxH,
                              offsetX,
                              offsetY,
                              step,
                              "Ummaaa..."
                            );
                            runMorphStage(ummaaaTargets, 1200, 0.18, "ummaaa", () => {
                              setPhase("hold_ummaaa");

                              // 5) Wait 2s, then launch small Love Icon from bottom point
                              timerRef.current = setTimeout(() => {
                                const heartTargets = buildHeartTargets(
                                  boxW,
                                  boxH,
                                  offsetX,
                                  offsetY,
                                  step
                                );
                                particlesRef.current = heartTargets.map((target) => ({
                                  startX: canvasW * 0.5,
                                  startY: canvasH - 4,
                                  startR: 1.6,
                                  targetX: target.x,
                                  targetY: target.y,
                                  targetR: target.r,
                                  delay: Math.random() * 0.4,
                                }));

                                setPhase("heart");
                                const heartDurationMs = 2400;
                                const heartStart = performance.now();

                                const heartLoop = (nowHeart: number) => {
                                  const heartDone = drawFrame(nowHeart - heartStart, heartDurationMs);
                                  if (heartDone) {
                                    drawFrame(heartDurationMs, heartDurationMs);
                                    rafRef.current = null;
                                    setPhase("complete");
                                    timerRef.current = setTimeout(() => {
                                      onClose();
                                    }, 1800);
                                  } else {
                                    rafRef.current = requestAnimationFrame(heartLoop);
                                  }
                                };

                                rafRef.current = requestAnimationFrame(heartLoop);
                              }, 2000);
                            });
                          }, 2000);
                        });
                      }, 2500);
                    } else {
                      rafRef.current = requestAnimationFrame(bdayLoop);
                    }
                  };

                  rafRef.current = requestAnimationFrame(bdayLoop);
                } else {
                  rafRef.current = requestAnimationFrame(exitLoop);
                }
              };

              rafRef.current = requestAnimationFrame(exitLoop);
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
  }, [clearTimers, drawFrame, onClose, runMorphStage]);

  useEffect(() => {
    if (!isOpen) {
      clearTimers();
      setPhase("idle");
      return;
    }

    if (autoStart) {
      startReveal();
      return () => {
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black p-0 overflow-hidden"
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

          {/* Full-Screen Canvas Container */}
          <div className="relative w-full h-full flex items-center justify-center">
            <canvas ref={canvasRef} className="block bg-black" />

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

          {/* Minimal Floating Footer Controls */}
          <div className="absolute bottom-5 left-0 right-0 z-20 flex items-center justify-center gap-3 pointer-events-none">
            {phase === "portrait" && (
              <p className="text-xs uppercase tracking-[0.25em] text-white/55 animate-pulse">
                Forming Portrait...
              </p>
            )}

            {phase === "complete" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 pointer-events-auto"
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
