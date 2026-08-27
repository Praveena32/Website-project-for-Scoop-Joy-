"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Sparkles,
  Star,
  MapPin,
  Heart,
  Flame,
  Check,
  ShoppingBag,
  Clock,
  Plus,
} from "lucide-react";
import type { Flavor, Location } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

type Props = {
  flavors: Flavor[];
  defaultFlavor: Flavor;
  location: Location;
};

const CRAVINGS = [
  { id: "caramel", label: "Caramel & Salt", icon: "🍯", flavorId: "1", highlight: "Buttery & Salty" },
  { id: "matcha", label: "Zen Matcha", icon: "🍵", flavorId: "2", highlight: "Earthy & Toasted" },
  { id: "berry", label: "Berry Basil", icon: "🍓", flavorId: "3", highlight: "Fresh & Aromatic" },
  { id: "chocolate", label: "Dark Cacao", icon: "🍫", flavorId: "4", highlight: "Rich & Velvety" },
];

export function InteractiveHero({ flavors, defaultFlavor, location }: Props) {
  const { addItem } = useCart();
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(defaultFlavor);
  const [activeCraving, setActiveCraving] = useState<string>("caramel");
  const [isAdded, setIsAdded] = useState(false);

  const handleSelectCraving = (craving: (typeof CRAVINGS)[0]) => {
    setActiveCraving(craving.id);
    const found = flavors.find((f) => f.id === craving.flavorId);
    if (found) {
      setSelectedFlavor(found);
    }
  };

  const handleQuickAdd = () => {
    addItem({
      id: selectedFlavor.id,
      name: selectedFlavor.name,
      price: selectedFlavor.price,
      image: selectedFlavor.image,
      slug: selectedFlavor.slug,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1600);
  };

  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 min-h-[95vh] flex items-center overflow-hidden">
      {/* VIBRANT GRADIENT BACKDROP & GLOWS */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/80 via-[hsl(var(--cream))] to-amber-100/60" />
      <div className="absolute -top-10 -right-10 w-[32rem] h-[32rem] bg-gradient-to-br from-pink-400/30 via-rose-300/20 to-purple-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-[32rem] h-[32rem] bg-gradient-to-tr from-emerald-300/25 via-teal-200/20 to-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl pointer-events-none" />

      {/* FLOATING SPRINKLES ACCENTS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-28 left-[12%] text-2xl"
        >
          ✨
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/3 right-[8%] text-3xl"
        >
          🍨
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-24 left-[20%] text-xl"
        >
          🍓
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-32 right-[25%] text-2xl"
        >
          🌸
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 grid lg:grid-cols-12 gap-12 items-center">
        {/* LEFT COLUMN: HERO COPY & INTERACTIVE CRAVING BAR */}
        <div className="lg:col-span-7 z-10">
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold mb-6 border border-pink-200 shadow-sm text-[hsl(var(--berry))]">
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>Handcrafted Daily in Colombo • Zero Preservatives</span>
          </div>

          <h1 className="font-[family-name:var(--font-nunito)] text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.03] tracking-tight text-balance text-[hsl(var(--charcoal))]">
            Life is short.
            <br />
            <span className="bg-gradient-to-r from-[hsl(var(--berry))] via-pink-600 to-rose-500 bg-clip-text text-transparent">
              Eat extraordinary scoops.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-gray-700 max-w-xl leading-relaxed font-normal">
            Immerse yourself in our pastel parlour & sunlit terrace. Small-batch artisan ice cream made with real dairy, pure vanilla beans, and single-origin fruits.
          </p>

          {/* INTERACTIVE CRAVING PICKER */}
          <div className="mt-8 p-4 rounded-3xl bg-white/80 backdrop-blur-md border border-black/5 shadow-md">
            <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-1.5">
              <span>What is your craving right now?</span>
              <span className="text-[hsl(var(--berry))]">• Tap to preview</span>
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CRAVINGS.map((c) => {
                const isActive = activeCraving === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCraving(c)}
                    className={`py-2 px-3 rounded-2xl text-left transition-all duration-200 flex items-center gap-2 border ${
                      isActive
                        ? "bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white border-transparent shadow-md shadow-pink-500/20 scale-[1.02]"
                        : "bg-white text-gray-700 border-black/5 hover:border-pink-200 hover:bg-pink-50/50"
                    }`}
                  >
                    <span className="text-xl">{c.icon}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate leading-tight">
                        {c.label}
                      </p>
                      <p
                        className={`text-[10px] truncate mt-0.5 ${
                          isActive ? "text-pink-100 font-medium" : "text-gray-400"
                        }`}
                      >
                        {c.highlight}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <Link
              href="/order"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[hsl(var(--berry))] via-pink-600 to-[hsl(var(--raspberry))] text-white px-8 py-4 rounded-full font-extrabold text-lg shadow-xl shadow-pink-500/30 hover:shadow-pink-500/45 hover:scale-[1.02] active:scale-[0.99] transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Order for Pickup</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="#reservations"
              className="inline-flex items-center gap-2 bg-white/95 backdrop-blur text-[hsl(var(--charcoal))] px-7 py-4 rounded-full font-bold text-lg border border-black/10 hover:bg-pink-50/70 hover:border-pink-200 hover:scale-[1.02] active:scale-[0.99] transition-all shadow-sm"
            >
              <Calendar className="w-5 h-5 text-[hsl(var(--berry))]" />
              <span>Book a Table</span>
            </Link>

            <Link
              href="#carousel-menu"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[hsl(var(--berry))] hover:text-pink-700 px-3 py-2 rounded-full hover:bg-pink-100/50 transition"
            >
              <span>Explore 360° Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* STATS / TRUST */}
          <div className="mt-10 flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-3.5 py-1.5 rounded-full border border-black/5 shadow-2xs">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="font-extrabold text-gray-800">4.9</span>
              <span className="text-gray-500 text-xs">(2,400+ reviews)</span>
            </div>

            <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-3.5 py-1.5 rounded-full border border-black/5 shadow-2xs text-gray-700">
              <MapPin className="w-4 h-4 text-[hsl(var(--berry))]" />
              <span className="font-medium text-xs">
                {location.name} · {location.hours}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DYNAMIC 3D SHOWCASE SCOOP */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-square max-w-md mx-auto">
            {/* AMBIENT ROTATING GLOW RING */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-400/40 via-rose-300/30 to-amber-300/30 rounded-[3rem] rotate-6 scale-105 blur-xl animate-pulse" />

            <div className="relative w-full h-full rounded-[2.8rem] overflow-hidden shadow-2xl border-4 border-white bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedFlavor.id}
                  initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.05, rotate: 4 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={selectedFlavor.image}
                    alt={selectedFlavor.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                  {/* FLAVOR CARD OVERLAY */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-white/95 backdrop-blur-md text-[hsl(var(--charcoal))] shadow-sm">
                      {selectedFlavor.tag ? `⭐ ${selectedFlavor.tag}` : "🍦 Artisan"}
                    </span>
                    <span className="px-3.5 py-1 rounded-full text-sm font-extrabold bg-[hsl(var(--berry))] text-white shadow-md shadow-pink-500/30">
                      {formatPrice(selectedFlavor.price)}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-semibold text-pink-200 uppercase tracking-widest">
                      Live Flavor Preview
                    </p>
                    <h3 className="font-extrabold text-2xl drop-shadow-md">
                      {selectedFlavor.name}
                    </h3>
                    <p className="text-xs text-white/90 line-clamp-2 mt-1">
                      {selectedFlavor.description}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleQuickAdd}
                        className={`flex-1 py-2.5 px-4 rounded-full font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 ${
                          isAdded
                            ? "bg-emerald-500 text-white"
                            : "bg-white text-[hsl(var(--berry))] hover:bg-pink-50"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added to Bag!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Quick Add {formatPrice(selectedFlavor.price)}</span>
                          </>
                        )}
                      </button>

                      {selectedFlavor.slug && (
                        <Link
                          href={`/menu/${selectedFlavor.slug}`}
                          className="px-3.5 py-2.5 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md hover:bg-white/30 text-white transition"
                        >
                          Details
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
