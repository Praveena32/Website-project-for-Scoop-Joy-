"use client";

import { motion } from "framer-motion";
import type { Flavor } from "@/lib/data";

type Props = {
  flavor: Flavor;
};

export function HeroBadge({ flavor }: Props) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl shadow-pink-500/10 p-3.5 sm:p-4 flex items-center gap-3.5 border border-pink-100"
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center text-2xl shadow-md shadow-pink-500/25">
        🍦
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[hsl(var(--berry))] bg-pink-50 px-2 py-0.5 rounded-md">
            Today&apos;s Special
          </span>
        </div>
        <p className="font-extrabold text-sm sm:text-base text-[hsl(var(--charcoal))] mt-0.5">
          {flavor.name}
        </p>
      </div>
    </motion.div>
  );
}
