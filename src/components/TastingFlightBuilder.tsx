"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Plus,
  Check,
  ShoppingBag,
  RotateCw,
  Layers,
  Heart,
  Flame,
  Award,
  Coffee,
} from "lucide-react";
import type { Flavor } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { triggerConfetti } from "./ConfettiEffect";

type Props = {
  flavors: Flavor[];
};

const CURATED_FLIGHTS = [
  {
    name: "⭐ House Bestsellers Flight",
    desc: "Our top 4 crowd favorites for the ultimate parlour intro.",
    flavorIndices: [0, 1, 5, 7], // Salted Caramel, Matcha, Pistachio Rose, Cookies
  },
  {
    name: "🍓 Summer Blossom & Orchard",
    desc: "Refreshing fruit-forward scoops paired with calming matcha.",
    flavorIndices: [2, 6, 1, 4], // Strawberry, Mango, Matcha, Vanilla
  },
  {
    name: "🍫 Rich Decadence & Caramel",
    desc: "Intense dark cocoa, buttery caramel, cookies, and sweet cream.",
    flavorIndices: [3, 0, 7, 4], // Dark Choc, Caramel, Cookies, Vanilla
  },
];

const FLAVOR_THEMES: Record<string, { bg: string; emoji: string; note: string }> = {
  "1": { bg: "#f0b462", emoji: "🍯", note: "Salty Butter Swirl" },
  "2": { bg: "#7ea368", emoji: "🍵", note: "Earthy Zen Matcha" },
  "3": { bg: "#f7889b", emoji: "🍓", note: "Fresh Garden Berry" },
  "4": { bg: "#4a2511", emoji: "🍫", note: "70% Single-Origin" },
  "5": { bg: "#fcf8eb", emoji: "🍦", note: "Madagascar Bean" },
  "6": { bg: "#a7c793", emoji: "🥜", note: "Toasted & Rose Finish" },
  "7": { bg: "#f6b333", emoji: "🥭", note: "Alphonso & Cream" },
  "8": { bg: "#ece6d8", emoji: "🍪", note: "Chocolate Crumble" },
};

export function TastingFlightBuilder({ flavors }: Props) {
  const { addItem } = useCart();

  const [slot1, setSlot1] = useState<string>(flavors[0]?.id || "1");
  const [slot2, setSlot2] = useState<string>(flavors[1]?.id || "2");
  const [slot3, setSlot3] = useState<string>(flavors[5]?.id || "6");
  const [slot4, setSlot4] = useState<string>(flavors[7]?.id || "8");

  const [isAdded, setIsAdded] = useState(false);
  const flightPrice = 950; // Rs. 950

  const handleApplyCurated = (indices: number[]) => {
    if (flavors[indices[0]]) setSlot1(flavors[indices[0]].id);
    if (flavors[indices[1]]) setSlot2(flavors[indices[1]].id);
    if (flavors[indices[2]]) setSlot3(flavors[indices[2]].id);
    if (flavors[indices[3]]) setSlot4(flavors[indices[3]].id);
  };

  const handleAddFlight = () => {
    const f1 = flavors.find((f) => f.id === slot1)?.name || "Flavour 1";
    const f2 = flavors.find((f) => f.id === slot2)?.name || "Flavour 2";
    const f3 = flavors.find((f) => f.id === slot3)?.name || "Flavour 3";
    const f4 = flavors.find((f) => f.id === slot4)?.name || "Flavour 4";

    const customName = `4-Scoop Tasting Flight Paddle (${f1}, ${f2}, ${f3}, ${f4})`;

    addItem({
      id: `tasting-flight-${Date.now()}`,
      name: customName,
      price: flightPrice,
      image: flavors.find((f) => f.id === slot1)?.image || flavors[0].image,
      slug: "tasting-flight",
    });

    setIsAdded(true);
    triggerConfetti();
    setTimeout(() => setIsAdded(false), 2000);
  };

  const slots = [
    { num: 1, id: slot1, set: setSlot1, label: "Slot 1 (Starter)" },
    { num: 2, id: slot2, set: setSlot2, label: "Slot 2 (Zesty/Herbal)" },
    { num: 3, id: slot3, set: setSlot3, label: "Slot 3 (Signature)" },
    { num: 4, id: slot4, set: setSlot4, label: "Slot 4 (Grand Finale)" },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-pink-500/15 text-amber-800 border border-amber-200 shadow-2xs mb-2">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>Artisan Parlour Experience</span>
          </div>
          <h2 className="font-[family-name:var(--font-nunito)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
            4-Scoop Tasting Paddle
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-1">
            Sample four handcrafted artisan scoops served on a wooden parlour paddle with crispy waffle chips.
          </p>
        </div>

        <div className="bg-amber-100/70 border border-amber-200/80 px-4 py-2 rounded-2xl flex items-center gap-2.5">
          <span className="text-2xl">🪵</span>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
              Parlour Flight Price
            </p>
            <p className="text-lg font-extrabold text-[hsl(var(--berry))]">
              {formatPrice(flightPrice)}
            </p>
          </div>
        </div>
      </div>

      {/* CURATED PRESET FLIGHTS */}
      <div className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[hsl(var(--berry))]" />
          <span>Curated Paddle Pairings (Click to Load):</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CURATED_FLIGHTS.map((cf, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleApplyCurated(cf.flavorIndices)}
              className="p-3.5 rounded-2xl bg-white hover:bg-pink-50/60 border border-black/5 hover:border-pink-200 text-left transition-all duration-200 shadow-2xs hover:scale-[1.01] group"
            >
              <h4 className="font-extrabold text-xs text-[hsl(var(--charcoal))] group-hover:text-[hsl(var(--berry))]">
                {cf.name}
              </h4>
              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                {cf.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT / TOP: LIVE TEAKWOOD PADDLE STAGE */}
        <div className="lg:col-span-12 xl:col-span-6">
          <div className="bg-gradient-to-b from-white/95 via-amber-50/40 to-pink-50/30 rounded-[2.5rem] p-6 sm:p-8 border border-amber-200/60 shadow-xl relative overflow-hidden flex flex-col items-center justify-between">
            <div className="w-full flex justify-between items-center mb-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
                Wooden Tasting Paddle Board
              </span>
              <span className="text-xs font-bold text-gray-500">
                4 Mini Scoops + Waffle Crisps
              </span>
            </div>

            {/* TEAKWOOD PADDLE BOARD GRAPHIC */}
            <div className="relative w-full max-w-lg my-6 py-6 px-4 sm:px-6 bg-gradient-to-r from-[#b57a3e] via-[#c98e4f] to-[#995f26] rounded-3xl border-4 border-[#e8ba7a] shadow-2xl flex flex-col items-center">
              {/* HANDLE HOLE */}
              <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-8 h-12 bg-gradient-to-r from-[#995f26] to-[#7a4817] rounded-l-2xl border-l-4 border-y-4 border-[#e8ba7a] flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-white/40 shadow-inner" />
              </div>

              {/* 4 SCOOP DISHES ON BOARD */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
                {slots.map((s, idx) => {
                  const f = flavors.find((item) => item.id === s.id) || flavors[0];
                  const theme = FLAVOR_THEMES[s.id] || FLAVOR_THEMES["1"];

                  return (
                    <motion.div
                      key={`slot-display-${s.num}-${s.id}`}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-white/90 backdrop-blur-md rounded-2xl p-2.5 flex flex-col items-center text-center shadow-lg border-2 border-white"
                    >
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 bg-amber-100/90 px-2 py-0.5 rounded-full mb-2">
                        #{idx + 1}
                      </span>

                      {/* MINI SCOOP SPHERE */}
                      <div
                        className="w-14 h-14 rounded-full shadow-inner flex items-center justify-center text-2xl border-2 border-white/80 relative my-1"
                        style={{
                          backgroundColor: theme.bg,
                          boxShadow: `0 4px 12px ${theme.bg}80`,
                        }}
                      >
                        <span>{theme.emoji}</span>
                      </div>

                      <p className="font-extrabold text-xs text-[hsl(var(--charcoal))] truncate w-full mt-1">
                        {f.name}
                      </p>
                      <p className="text-[9px] text-gray-500 truncate w-full font-medium">
                        {theme.note}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* WAFFLE CRISPS ON PADDLE */}
              <div className="mt-4 flex items-center justify-center gap-2 bg-amber-950/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-white text-[11px] font-bold">
                <span>🧇 Served with 4 Golden Waffle Crisps</span>
              </div>
            </div>

            {/* ACTION CARD */}
            <div className="w-full bg-white rounded-3xl p-5 border border-black/5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-500 font-medium">Paddle Total:</span>
                <p className="text-2xl font-extrabold text-[hsl(var(--berry))]">
                  {formatPrice(flightPrice)}
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddFlight}
                className={`py-3.5 px-7 rounded-full font-extrabold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                  isAdded
                    ? "bg-emerald-500 text-white shadow-emerald-500/25"
                    : "bg-gradient-to-r from-[hsl(var(--berry))] via-pink-600 to-[hsl(var(--raspberry))] text-white shadow-pink-500/30 hover:shadow-pink-500/40 hover:scale-[1.02] active:scale-[0.99]"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Flight Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add 4-Scoop Flight to Order</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: FLAVOR SELECTION SLOTS */}
        <div className="lg:col-span-12 xl:col-span-6 space-y-4">
          {slots.map((s) => (
            <div
              key={s.num}
              className="bg-white rounded-3xl p-5 border border-black/5 shadow-sm"
            >
              <div className="flex justify-between items-center mb-2.5">
                <h4 className="font-extrabold text-sm text-[hsl(var(--charcoal))] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold flex items-center justify-center">
                    {s.num}
                  </span>
                  <span>{s.label}</span>
                </h4>
                <span className="text-xs font-bold text-[hsl(var(--berry))] bg-pink-50 px-2.5 py-0.5 rounded-full">
                  {flavors.find((f) => f.id === s.id)?.name}
                </span>
              </div>

              {/* 8 FLAVOR BUTTONS */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {flavors.map((flavor) => {
                  const isSelected = s.id === flavor.id;
                  const theme = FLAVOR_THEMES[flavor.id] || FLAVOR_THEMES["1"];

                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => s.set(flavor.id)}
                      className={`p-2 rounded-xl text-left border text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? "border-[hsl(var(--berry))] bg-pink-50 text-[hsl(var(--berry))] shadow-2xs scale-[1.02]"
                          : "border-black/5 bg-gray-50/70 text-gray-700 hover:bg-white hover:border-gray-300"
                      }`}
                    >
                      <span className="text-base">{theme.emoji}</span>
                      <span className="truncate">{flavor.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
