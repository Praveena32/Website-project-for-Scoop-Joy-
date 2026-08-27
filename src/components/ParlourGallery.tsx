"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Maximize2,
  X,
  MapPin,
  Coffee,
  Sun,
  ShieldCheck,
  Wifi,
  Heart,
} from "lucide-react";
import type { ParlourPhoto } from "@/lib/data";

type Props = {
  photos: ParlourPhoto[];
};

export function ParlourGallery({ photos }: Props) {
  const [activeTab, setActiveTab] = useState<"all" | "interior" | "exterior" | "counter">("all");
  const [selectedPhoto, setSelectedPhoto] = useState<ParlourPhoto | null>(null);

  const filteredPhotos =
    activeTab === "all"
      ? photos
      : photos.filter((p) => p.category === activeTab);

  const filterTabs = [
    { id: "all", label: "All Spaces", icon: "✨", count: photos.length },
    {
      id: "interior",
      label: "Interior Lounge",
      icon: "🛋️",
      count: photos.filter((p) => p.category === "interior").length,
    },
    {
      id: "exterior",
      label: "Patio & Exterior",
      icon: "🌿",
      count: photos.filter((p) => p.category === "exterior").length,
    },
    {
      id: "counter",
      label: "Artisan Scoop Bar",
      icon: "🍨",
      count: photos.filter((p) => p.category === "counter").length,
    },
  ] as const;

  return (
    <div>
      {/* AMENITIES / HIGHLIGHTS PILLS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {[
          {
            icon: Coffee,
            title: "AC Velvet Lounge",
            desc: "Cozy pastel booths & booths",
            color: "from-pink-500/10 to-rose-500/10 text-pink-600 border-pink-200/60",
          },
          {
            icon: Sun,
            title: "Garden Patio Terrace",
            desc: "Open-air & fairy lights",
            color: "from-amber-500/10 to-orange-500/10 text-amber-600 border-amber-200/60",
          },
          {
            icon: Wifi,
            title: "Fast Wi-Fi & Power",
            desc: "Work, study & dessert catchups",
            color: "from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-200/60",
          },
          {
            icon: Heart,
            title: "Pet-Friendly Patio",
            desc: "Puppy scoop cups available",
            color: "from-purple-500/10 to-indigo-500/10 text-purple-600 border-purple-200/60",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl bg-gradient-to-br ${item.color} border backdrop-blur-sm transition-all hover:scale-[1.02]`}
          >
            <item.icon className="w-5 h-5 mb-2" />
            <h4 className="font-bold text-sm text-[hsl(var(--charcoal))]">
              {item.title}
            </h4>
            <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {filterTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm ${
                isActive
                  ? "bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white shadow-md shadow-pink-500/25 scale-105"
                  : "bg-white text-gray-700 hover:bg-pink-50/60 border border-black/5 hover:border-pink-200"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* PHOTO GRID */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredPhotos.map((photo, index) => (
            <motion.div
              layout
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              onClick={() => setSelectedPhoto(photo)}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-black/5 cursor-pointer transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* TAG BADGE */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/90 backdrop-blur-md text-[hsl(var(--charcoal))] shadow-sm">
                    {photo.category === "interior" && "🛋️"}
                    {photo.category === "exterior" && "🌿"}
                    {photo.category === "counter" && "🍨"}
                    {photo.categoryLabel}
                  </span>
                </div>

                {/* ZOOM ICON */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 shadow-md">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* CAPTION ON IMAGE */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-bold text-lg leading-snug drop-shadow-sm">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-1 mt-1 font-light">
                    {photo.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black">
                <Image
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6 bg-gradient-to-b from-white to-pink-50/30 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[hsl(var(--berry))] bg-pink-100/80 px-3 py-1 rounded-full mb-1.5">
                    {selectedPhoto.categoryLabel}
                  </span>
                  <h3 className="text-xl font-bold text-[hsl(var(--charcoal))]">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedPhoto.description}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  <a
                    href="#reservations"
                    onClick={() => setSelectedPhoto(null)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-md shadow-pink-500/25 hover:opacity-95 transition"
                  >
                    <span>Reserve a Table Here</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
