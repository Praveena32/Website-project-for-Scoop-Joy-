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
  Dices,
  Flame,
  Heart,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import type { Flavor } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { triggerConfetti } from "./ConfettiEffect";

type Props = {
  flavors: Flavor[];
};

type ScoopSize = "single" | "double" | "triple";
type Vessel = "waffle-bowl" | "waffle-cone" | "glass-cup";

interface Drizzle {
  id: string;
  name: string;
  price: number;
  color: string;
  emoji: string;
}

interface Topping {
  id: string;
  name: string;
  price: number;
  emoji: string;
}

const VESSELS: { id: Vessel; name: string; price: number; icon: string; desc: string }[] = [
  {
    id: "waffle-bowl",
    name: "Artisan Waffle Bowl",
    price: 150,
    icon: "🥣",
    desc: "Freshly pressed golden cinnamon waffle bowl",
  },
  {
    id: "waffle-cone",
    name: "Crispy Sugar Cone",
    price: 100,
    icon: "🍦",
    desc: "Crunchy double-baked waffle cone",
  },
  {
    id: "glass-cup",
    name: "Parlour Chill Dish",
    price: 0,
    icon: "🍨",
    desc: "Eco-friendly insulated dish or chilled glass",
  },
];

const DRIZZLES: Drizzle[] = [
  { id: "none", name: "No Drizzle", price: 0, color: "transparent", emoji: "🚫" },
  { id: "fudge", name: "Warm Belgian Fudge", price: 120, color: "#3d1d0c", emoji: "🍫" },
  { id: "caramel", name: "Sea Salt Butter Caramel", price: 120, color: "#c2741d", emoji: "🍯" },
  { id: "strawberry", name: "Wild Strawberry Coulis", price: 120, color: "#d92055", emoji: "🍓" },
  { id: "mango", name: "Alphonso Mango Glaze", price: 100, color: "#e89410", emoji: "🥭" },
];

const TOPPINGS: Topping[] = [
  { id: "cherry-cream", name: "Whipped Cream & Cherry", price: 120, emoji: "🍒" },
  { id: "pistachios", name: "Toasted Pistachio Bits", price: 150, emoji: "🥜" },
  { id: "cookie-crumbs", name: "Crushed Oreo Cookies", price: 100, emoji: "🍪" },
  { id: "rainbow-sprinkles", name: "Rainbow Carnival Sprinkles", price: 80, emoji: "✨" },
  { id: "chocochips", name: "Dark Chocolate Curls", price: 90, emoji: "🍫" },
];

// Color mapping for dynamic rendered scoops
const FLAVOR_COLORS: Record<string, { bg: string; text: string; accent: string; emoji: string }> = {
  "1": { bg: "#f0b462", text: "#633800", accent: "#d48b28", emoji: "🍯" }, // Caramel
  "2": { bg: "#7ea368", text: "#1b380a", accent: "#422818", emoji: "🍵" }, // Matcha
  "3": { bg: "#f7889b", text: "#6e0b1e", accent: "#48bb78", emoji: "🍓" }, // Strawberry
  "4": { bg: "#4a2511", text: "#f7e3d2", accent: "#ffffff", emoji: "🍫" }, // Dark chocolate
  "5": { bg: "#fcf8eb", text: "#52442e", accent: "#8c7853", emoji: "🍦" }, // Vanilla
  "6": { bg: "#a7c793", text: "#193608", accent: "#e53e3e", emoji: "🥜" }, // Pistachio
  "7": { bg: "#f6b333", text: "#5c3600", accent: "#ffffff", emoji: "🥭" }, // Mango
  "8": { bg: "#ece6d8", text: "#2d2d2d", accent: "#231f20", emoji: "🍪" }, // Cookies & cream
};

export function SundaeCustomizer({ flavors }: Props) {
  const { addItem } = useCart();

  const [size, setSize] = useState<ScoopSize>("double");
  const [vessel, setVessel] = useState<Vessel>("waffle-bowl");
  const [scoop1, setScoop1] = useState<string>(flavors[0]?.id || "1");
  const [scoop2, setScoop2] = useState<string>(flavors[1]?.id || "2");
  const [scoop3, setScoop3] = useState<string>(flavors[2]?.id || "3");
  const [selectedDrizzle, setSelectedDrizzle] = useState<string>("caramel");
  const [selectedToppings, setSelectedToppings] = useState<string[]>(["cherry-cream", "pistachios"]);
  const [isAdded, setIsAdded] = useState(false);

  // Price calculations
  const basePriceBySize: Record<ScoopSize, number> = {
    single: 650,
    double: 1150,
    triple: 1600,
  };

  const vesselData = VESSELS.find((v) => v.id === vessel) || VESSELS[0];
  const drizzleData = DRIZZLES.find((d) => d.id === selectedDrizzle) || DRIZZLES[0];
  const toppingsPrice = selectedToppings.reduce((sum, tid) => {
    const t = TOPPINGS.find((top) => top.id === tid);
    return sum + (t ? t.price : 0);
  }, 0);

  const totalPrice =
    basePriceBySize[size] +
    vesselData.price +
    drizzleData.price +
    toppingsPrice;

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleRandomize = () => {
    const sizes: ScoopSize[] = ["single", "double", "triple"];
    const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
    setSize(randomSize);

    const randomVessel = VESSELS[Math.floor(Math.random() * VESSELS.length)].id;
    setVessel(randomVessel);

    const shuffled = [...flavors].sort(() => 0.5 - Math.random());
    setScoop1(shuffled[0].id);
    setScoop2(shuffled[1].id);
    setScoop3(shuffled[2].id);

    const randomDrizzle = DRIZZLES[Math.floor(Math.random() * DRIZZLES.length)].id;
    setSelectedDrizzle(randomDrizzle);

    const shuffledToppings = [...TOPPINGS].sort(() => 0.5 - Math.random()).slice(0, 2);
    setSelectedToppings(shuffledToppings.map((t) => t.id));
  };

  const handleAddToOrder = () => {
    const f1 = flavors.find((f) => f.id === scoop1)?.name || "Vanilla";
    const f2 = flavors.find((f) => f.id === scoop2)?.name || "Caramel";
    const f3 = flavors.find((f) => f.id === scoop3)?.name || "Matcha";

    let scoopSummary = f1;
    if (size === "double") scoopSummary = `${f1} + ${f2}`;
    if (size === "triple") scoopSummary = `${f1} + ${f2} + ${f3}`;

    const customName = `Custom ${size.toUpperCase()} Sundae (${vesselData.name}: ${scoopSummary})`;

    addItem({
      id: `custom-sundae-${Date.now()}`,
      name: customName,
      price: totalPrice,
      image: flavors.find((f) => f.id === scoop1)?.image || flavors[0].image,
      slug: "custom-sundae",
    });

    setIsAdded(true);
    triggerConfetti();
    setTimeout(() => setIsAdded(false), 2000);
  };

  const s1Color = FLAVOR_COLORS[scoop1] || FLAVOR_COLORS["1"];
  const s2Color = FLAVOR_COLORS[scoop2] || FLAVOR_COLORS["2"];
  const s3Color = FLAVOR_COLORS[scoop3] || FLAVOR_COLORS["3"];

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-amber-500/15 text-[hsl(var(--berry))] border border-pink-200 shadow-2xs mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Interactive Sundae Studio</span>
          </div>
          <h2 className="font-[family-name:var(--font-nunito)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
            Build Your Dream Sundae
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-1">
            Stack artisan scoops, pick fresh waffle vessels, layer warm drizzles, and top with crunch.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRandomize}
          className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-pink-50 text-gray-800 border border-pink-200 font-bold text-xs sm:text-sm shadow-sm hover:scale-105 active:scale-95 transition"
        >
          <Dices className="w-4 h-4 text-[hsl(var(--berry))]" />
          <span>Surprise Me / Chef Pick</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT / TOP: 3D SUNDAE VISUALIZER STAGE */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="bg-gradient-to-b from-white/95 via-pink-50/50 to-amber-50/40 rounded-[2.5rem] p-6 sm:p-8 border border-pink-100 shadow-xl shadow-pink-500/5 relative overflow-hidden flex flex-col items-center justify-between min-h-[480px]">
            {/* AMBIENT LIGHT CIRCLE */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl pointer-events-none" />

            {/* TOP SUMMARY PILL */}
            <div className="w-full flex justify-between items-center z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[hsl(var(--berry))] bg-pink-100 px-3 py-1 rounded-full">
                Live Sundae Stage
              </span>
              <span className="text-xs font-bold text-gray-500 bg-white/80 px-3 py-1 rounded-full border border-black/5">
                {size.toUpperCase()} SCOOP
              </span>
            </div>

            {/* DYNAMIC VISUAL SUNDAE STACK */}
            <div className="relative w-full max-w-[280px] h-[280px] my-6 flex flex-col items-center justify-end z-10">
              {/* TOPPING CHERRY & WHIP */}
              {selectedToppings.includes("cherry-cream") && (
                <motion.div
                  initial={{ scale: 0, y: -20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="text-4xl absolute -top-8 z-40 drop-shadow-md"
                >
                  🍒
                </motion.div>
              )}

              {/* TOPPING CRUNCH PARTICLES */}
              {selectedToppings.length > 0 && (
                <div className="absolute top-2 z-30 flex gap-2">
                  {selectedToppings.map((tid) => {
                    const top = TOPPINGS.find((t) => t.id === tid);
                    if (!top || tid === "cherry-cream") return null;
                    return (
                      <span key={tid} className="text-xl animate-bounce">
                        {top.emoji}
                      </span>
                    );
                  })}
                </div>
              )}

              {/* SCOOP 3 (IF TRIPLE) */}
              {size === "triple" && (
                <motion.div
                  key={`scoop3-${scoop3}`}
                  initial={{ scale: 0, y: -40 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-24 h-24 rounded-full shadow-lg border-2 border-white/60 relative z-20 flex items-center justify-center -mb-8"
                  style={{
                    backgroundColor: s3Color.bg,
                    boxShadow: `0 8px 20px ${s3Color.bg}80`,
                  }}
                >
                  <span className="text-2xl">{s3Color.emoji}</span>
                  {selectedDrizzle !== "none" && (
                    <div
                      className="absolute inset-x-2 top-0 h-4 rounded-full opacity-80"
                      style={{ backgroundColor: drizzleData.color }}
                    />
                  )}
                </motion.div>
              )}

              {/* SCOOP 2 (IF DOUBLE OR TRIPLE) */}
              {(size === "double" || size === "triple") && (
                <motion.div
                  key={`scoop2-${scoop2}`}
                  initial={{ scale: 0, y: -30 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-28 h-28 rounded-full shadow-lg border-2 border-white/60 relative z-15 flex items-center justify-center -mb-8"
                  style={{
                    backgroundColor: s2Color.bg,
                    boxShadow: `0 10px 24px ${s2Color.bg}80`,
                  }}
                >
                  <span className="text-3xl">{s2Color.emoji}</span>
                  {selectedDrizzle !== "none" && (
                    <div
                      className="absolute inset-x-3 top-0 h-4 rounded-full opacity-80"
                      style={{ backgroundColor: drizzleData.color }}
                    />
                  )}
                </motion.div>
              )}

              {/* SCOOP 1 (BASE SCOOP) */}
              <motion.div
                key={`scoop1-${scoop1}`}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="w-32 h-32 rounded-full shadow-xl border-2 border-white/70 relative z-10 flex items-center justify-center -mb-6"
                style={{
                  backgroundColor: s1Color.bg,
                  boxShadow: `0 12px 28px ${s1Color.bg}80`,
                }}
              >
                <span className="text-4xl">{s1Color.emoji}</span>
              </motion.div>

              {/* CHOSEN VESSEL GRAPHIC */}
              <div className="relative z-0 flex flex-col items-center">
                {vessel === "waffle-bowl" && (
                  <div className="w-44 h-16 bg-gradient-to-b from-[#d4974f] to-[#aa6e29] rounded-b-[3rem] border-4 border-[#e8ba7a] shadow-xl flex items-center justify-center text-white font-extrabold text-xs tracking-wider">
                    🧇 WAFFLE BOWL
                  </div>
                )}
                {vessel === "waffle-cone" && (
                  <div className="w-0 h-0 border-l-[32px] border-l-transparent border-r-[32px] border-r-transparent border-t-[72px] border-t-[#d4974f] drop-shadow-lg -mt-2" />
                )}
                {vessel === "glass-cup" && (
                  <div className="w-40 h-14 bg-white/70 backdrop-blur-md rounded-b-3xl border-2 border-white/90 shadow-lg flex items-center justify-center text-gray-500 font-bold text-xs">
                    🍨 PARLOUR DISH
                  </div>
                )}
              </div>
            </div>

            {/* PRICE & ADD TO BAG BOX */}
            <div className="w-full bg-white rounded-3xl p-5 border border-black/5 shadow-md z-10">
              <div className="flex justify-between items-center mb-3 text-sm">
                <span className="font-bold text-gray-600">Total Sundae Price:</span>
                <span className="font-extrabold text-2xl text-[hsl(var(--berry))]">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddToOrder}
                className={`w-full py-3.5 px-6 rounded-2xl font-extrabold text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                  isAdded
                    ? "bg-emerald-500 text-white shadow-emerald-500/25"
                    : "bg-gradient-to-r from-[hsl(var(--berry))] via-pink-600 to-[hsl(var(--raspberry))] text-white shadow-pink-500/30 hover:shadow-pink-500/40 hover:scale-[1.01] active:scale-[0.99]"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added Sundae to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add Custom Sundae to Order</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT / BOTTOM: MULTI-STEP CUSTOMIZER CONTROLS */}
        <div className="lg:col-span-7 space-y-6">
          {/* STEP 1: SIZE & VESSEL */}
          <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm space-y-5">
            <div>
              <h3 className="font-bold text-lg text-[hsl(var(--charcoal))] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-pink-100 text-[hsl(var(--berry))] text-xs font-extrabold flex items-center justify-center">
                  1
                </span>
                <span>Select Number of Scoops</span>
              </h3>
              <div className="grid grid-cols-3 gap-3 mt-3">
                {(
                  [
                    { id: "single", label: "Single Scoop", price: "Rs. 650", icon: "🍨" },
                    { id: "double", label: "Double Stack", price: "Rs. 1,150", icon: "🍨🍨", badge: "Popular" },
                    { id: "triple", label: "Triple Tower", price: "Rs. 1,600", icon: "🍨🍨🍨", badge: "Best Value" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSize(s.id)}
                    className={`p-3.5 rounded-2xl border-2 text-center transition-all ${
                      size === s.id
                        ? "border-[hsl(var(--berry))] bg-pink-50/70 shadow-sm"
                        : "border-black/5 bg-gray-50/50 hover:bg-white"
                    }`}
                  >
                    <span className="text-xl block mb-1">{s.icon}</span>
                    <p className="font-bold text-xs text-[hsl(var(--charcoal))]">
                      {s.label}
                    </p>
                    <p className="text-[11px] font-extrabold text-[hsl(var(--berry))] mt-0.5">
                      {s.price}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-black/5">
              <h4 className="font-bold text-sm text-gray-700 mb-2.5">
                Choose Your Vessel
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {VESSELS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVessel(v.id)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                      vessel === v.id
                        ? "border-[hsl(var(--berry))] bg-pink-50/70 shadow-2xs"
                        : "border-black/5 bg-gray-50/50 hover:bg-white"
                    }`}
                  >
                    <span className="text-2xl">{v.icon}</span>
                    <div className="min-w-0">
                      <p className="font-bold text-xs truncate text-[hsl(var(--charcoal))]">
                        {v.name}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {v.price > 0 ? `+${formatPrice(v.price)}` : "Included"}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* STEP 2: FLAVOR SELECTION */}
          <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-[hsl(var(--charcoal))] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-pink-100 text-[hsl(var(--berry))] text-xs font-extrabold flex items-center justify-center">
                2
              </span>
              <span>Pick Your Flavours</span>
            </h3>

            {/* SCOOP 1 */}
            <div>
              <label className="block text-xs font-extrabold text-gray-600 mb-1.5 uppercase tracking-wider">
                First Scoop (Base)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {flavors.map((f) => (
                  <button
                    key={`s1-${f.id}`}
                    type="button"
                    onClick={() => setScoop1(f.id)}
                    className={`p-2 rounded-xl border text-left transition-all text-xs font-bold truncate flex items-center gap-1.5 ${
                      scoop1 === f.id
                        ? "border-[hsl(var(--berry))] bg-pink-50 text-[hsl(var(--berry))]"
                        : "border-black/5 bg-gray-50 text-gray-700 hover:bg-white"
                    }`}
                  >
                    <span>{FLAVOR_COLORS[f.id]?.emoji || "🍨"}</span>
                    <span className="truncate">{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SCOOP 2 */}
            {(size === "double" || size === "triple") && (
              <div className="pt-3 border-t border-black/5">
                <label className="block text-xs font-extrabold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Second Scoop (Middle)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {flavors.map((f) => (
                    <button
                      key={`s2-${f.id}`}
                      type="button"
                      onClick={() => setScoop2(f.id)}
                      className={`p-2 rounded-xl border text-left transition-all text-xs font-bold truncate flex items-center gap-1.5 ${
                        scoop2 === f.id
                          ? "border-[hsl(var(--berry))] bg-pink-50 text-[hsl(var(--berry))]"
                          : "border-black/5 bg-gray-50 text-gray-700 hover:bg-white"
                      }`}
                    >
                      <span>{FLAVOR_COLORS[f.id]?.emoji || "🍨"}</span>
                      <span className="truncate">{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SCOOP 3 */}
            {size === "triple" && (
              <div className="pt-3 border-t border-black/5">
                <label className="block text-xs font-extrabold text-gray-600 mb-1.5 uppercase tracking-wider">
                  Third Scoop (Top Crown)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {flavors.map((f) => (
                    <button
                      key={`s3-${f.id}`}
                      type="button"
                      onClick={() => setScoop3(f.id)}
                      className={`p-2 rounded-xl border text-left transition-all text-xs font-bold truncate flex items-center gap-1.5 ${
                        scoop3 === f.id
                          ? "border-[hsl(var(--berry))] bg-pink-50 text-[hsl(var(--berry))]"
                          : "border-black/5 bg-gray-50 text-gray-700 hover:bg-white"
                      }`}
                    >
                      <span>{FLAVOR_COLORS[f.id]?.emoji || "🍨"}</span>
                      <span className="truncate">{f.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* STEP 3: DRIZZLES */}
          <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm space-y-3">
            <h3 className="font-bold text-lg text-[hsl(var(--charcoal))] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-pink-100 text-[hsl(var(--berry))] text-xs font-extrabold flex items-center justify-center">
                3
              </span>
              <span>Warm Syrups & Drizzles</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {DRIZZLES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDrizzle(d.id)}
                  className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2 ${
                    selectedDrizzle === d.id
                      ? "border-[hsl(var(--berry))] bg-pink-50/70"
                      : "border-black/5 bg-gray-50/50 hover:bg-white"
                  }`}
                >
                  <span className="text-xl">{d.emoji}</span>
                  <div className="min-w-0">
                    <p className="font-bold text-xs truncate text-[hsl(var(--charcoal))]">
                      {d.name}
                    </p>
                    <p className="text-[10px] text-gray-500">
                      {d.price > 0 ? `+${formatPrice(d.price)}` : "Free"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 4: CRUNCH TOPPINGS */}
          <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-sm space-y-3">
            <h3 className="font-bold text-lg text-[hsl(var(--charcoal))] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-pink-100 text-[hsl(var(--berry))] text-xs font-extrabold flex items-center justify-center">
                4
              </span>
              <span>Artisan Crunch Toppings</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TOPPINGS.map((t) => {
                const isChecked = selectedToppings.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTopping(t.id)}
                    className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2 ${
                      isChecked
                        ? "border-[hsl(var(--berry))] bg-pink-50/70 shadow-2xs"
                        : "border-black/5 bg-gray-50/50 hover:bg-white"
                    }`}
                  >
                    <span className="text-xl">{t.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-xs truncate text-[hsl(var(--charcoal))]">
                        {t.name}
                      </p>
                      <p className="text-[10px] text-[hsl(var(--berry))] font-semibold">
                        +{formatPrice(t.price)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
