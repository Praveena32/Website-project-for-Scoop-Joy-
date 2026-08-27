"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  emoji?: string;
  rotation: number;
}

const COLORS = ["#ec4899", "#f59e0b", "#10b981", "#8b5cf6", "#3b82f6", "#f43f5e"];
const EMOJIS = ["🍨", "✨", "🍦", "🎉", "🍓", "💖", "⭐"];

export function triggerConfetti() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("scoop-confetti"));
  }
}

export function ConfettiEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const handleTrigger = () => {
      const newParticles: Particle[] = Array.from({ length: 32 }).map((_, i) => ({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * (typeof window !== "undefined" ? window.innerWidth * 0.8 : 600),
        y: -Math.random() * 350 - 50,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 12 + 6,
        emoji: Math.random() > 0.6 ? EMOJIS[Math.floor(Math.random() * EMOJIS.length)] : undefined,
        rotation: (Math.random() - 0.5) * 720,
      }));

      setParticles(newParticles);
      setTimeout(() => setParticles([]), 2200);
    };

    window.addEventListener("scoop-confetti", handleTrigger);
    return () => window.removeEventListener("scoop-confetti", handleTrigger);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] flex items-center justify-center overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0, rotate: 0 }}
            animate={{
              opacity: [1, 1, 0],
              x: p.x,
              y: [0, p.y, p.y + 400],
              scale: [0, 1.2, 0.8],
              rotate: p.rotation,
            }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute flex items-center justify-center font-bold"
            style={{
              width: p.emoji ? "auto" : p.size,
              height: p.emoji ? "auto" : p.size,
              backgroundColor: p.emoji ? "transparent" : p.color,
              borderRadius: p.emoji ? "0" : "50%",
            }}
          >
            {p.emoji && <span className="text-xl">{p.emoji}</span>}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
