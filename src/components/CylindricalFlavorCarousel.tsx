"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  ShoppingBag,
  Sparkles,
  RotateCw,
  Eye,
  Check,
  Flame,
} from "lucide-react";
import type { Flavor } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

type Props = {
  flavors: Flavor[];
};

export function CylindricalFlavorCarousel({ flavors }: Props) {
  const { addItem } = useCart();
  const containerRef = useRef<HTMLDivElement>(null);

  // Rotation in degrees
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [startRotation, setStartRotation] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const numItems = flavors.length;
  const angleStep = 360 / numItems; // 45 degrees for 8 items

  // Responsive cylinder radius
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cylinderRadius = isMobile ? 290 : 420;

  // Auto rotation loop
  useEffect(() => {
    if (!autoRotate || isDragging) return;

    const interval = setInterval(() => {
      setRotation((prev) => prev - 0.25);
    }, 20);

    return () => clearInterval(interval);
  }, [autoRotate, isDragging]);

  // Calculate the currently active (front-facing) flavor index
  const normalizedRotation = ((-rotation % 360) + 360) % 360;
  const activeIndex = Math.round(normalizedRotation / angleStep) % numItems;
  const activeFlavor = flavors[activeIndex] || flavors[0];

  // Mouse / Touch Drag handlers
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
    setStartRotation(rotation);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - startX;
    // 0.4 degrees per pixel drag
    setRotation(startRotation + deltaX * 0.4);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    // Snap to nearest flavor angle
    snapToNearest();
  };

  const snapToNearest = useCallback(() => {
    const currentAngle = rotation;
    const step = 360 / numItems;
    const nearestIndex = Math.round(currentAngle / step);
    const snappedAngle = nearestIndex * step;
    setRotation(snappedAngle);
  }, [rotation, numItems]);

  const rotateTo = (index: number) => {
    const targetAngle = -index * angleStep;
    // Find shortest rotation path
    const currentNorm = rotation % 360;
    let diff = (targetAngle - currentNorm) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    setRotation(rotation + diff);
  };

  const nextFlavor = () => {
    setRotation((prev) => Math.round(prev / angleStep) * angleStep - angleStep);
  };

  const prevFlavor = () => {
    setRotation((prev) => Math.round(prev / angleStep) * angleStep + angleStep);
  };

  const handleAddToCart = (flavor: Flavor, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    addItem({
      id: flavor.id,
      name: flavor.name,
      price: flavor.price,
      image: flavor.image,
      slug: flavor.slug,
    });
    setAddedId(flavor.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="relative w-full py-12 select-none overflow-hidden">
      {/* BACKGROUND AMBIENT RADIAL LIGHT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] bg-radial-glow opacity-80 pointer-events-none" />

      {/* HEADER WITH CONTROLS & FLAVOR HIGHLIGHT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-amber-500/15 text-[hsl(var(--berry))] border border-pink-200 shadow-2xs mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>360° Cylindrical Menu Experience</span>
          </div>
          <h2 className="font-[family-name:var(--font-nunito)] text-4xl sm:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
            Spin the Scoop Carousel
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-xl">
            Swipe left or right on the cylinder to explore our handcrafted flavors, textures, and prices in full 3D.
          </p>
        </div>

        {/* CONTROLS */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all shadow-sm ${
              autoRotate
                ? "bg-pink-100/90 text-[hsl(var(--berry))] border border-pink-300 shadow-pink-500/10"
                : "bg-white text-gray-700 border border-black/10 hover:bg-gray-50"
            }`}
          >
            <RotateCw
              className={`w-3.5 h-3.5 ${autoRotate ? "animate-spin" : ""}`}
              style={{ animationDuration: "6s" }}
            />
            <span>{autoRotate ? "Auto-Spin On" : "Auto-Spin Off"}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevFlavor}
              className="w-11 h-11 rounded-full bg-white border border-black/10 text-gray-700 hover:text-[hsl(var(--berry))] hover:border-pink-300 flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition"
              aria-label="Previous Flavor"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextFlavor}
              className="w-11 h-11 rounded-full bg-white border border-black/10 text-gray-700 hover:text-[hsl(var(--berry))] hover:border-pink-300 flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition"
              aria-label="Next Flavor"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3D CYLINDER VIEWPORT */}
      <div
        ref={containerRef}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
        className="relative w-full h-[520px] sm:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing perspective-[1200px]"
        style={{ perspective: isMobile ? "900px" : "1300px" }}
      >
        {/* VIRTUAL STAND BASE / GLOWING SHADOW PEDESTAL */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[340px] sm:w-[500px] h-[60px] bg-gradient-to-r from-transparent via-pink-400/20 to-transparent rounded-[100%] blur-xl pointer-events-none transform rotateX(60deg)" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[220px] sm:w-[320px] h-[30px] bg-black/10 rounded-[100%] blur-md pointer-events-none transform rotateX(60deg)" />

        {/* 3D ROTATING CYLINDER CONTAINER */}
        <div
          className="relative w-[270px] sm:w-[320px] h-[400px] sm:h-[440px] transition-transform duration-300 ease-out"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateY(${rotation}deg)`,
          }}
        >
          {flavors.map((flavor, index) => {
            const cardAngle = index * angleStep;
            // Calculate distance to front
            const effectiveAngle = (((cardAngle + rotation) % 360) + 360) % 360;
            const normAngle = ((effectiveAngle + 180) % 360) - 180;
            const absNorm = Math.abs(normAngle);
            const isFront = absNorm < 22.5;
            const isNear = absNorm < 70;

            // Opacity and scale based on angle around cylinder
            const opacity = Math.max(0.35, Math.cos((absNorm * Math.PI) / 180));
            const scale = isFront ? 1.04 : 0.94;

            return (
              <div
                key={flavor.id}
                onClick={() => {
                  if (!isFront) rotateTo(index);
                }}
                className="absolute inset-0 rounded-[2.2rem] overflow-hidden transition-all duration-300"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${cardAngle}deg) translateZ(${cylinderRadius}px) scale(${scale})`,
                  opacity: opacity,
                  backfaceVisibility: "visible",
                  zIndex: Math.round(100 - absNorm),
                }}
              >
                {/* CYLINDER CARD CONTENT */}
                <div
                  className={`w-full h-full bg-white rounded-[2.2rem] p-5 sm:p-6 flex flex-col justify-between border-2 transition-all duration-300 relative ${
                    isFront
                      ? "border-[hsl(var(--berry))] shadow-2xl shadow-pink-500/25 ring-4 ring-pink-400/20"
                      : "border-black/5 shadow-md hover:border-pink-300/80 bg-white/95"
                  }`}
                >
                  {/* TOP BADGES */}
                  <div className="flex items-center justify-between gap-2 z-10">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full shadow-2xs ${
                        flavor.tag === "Popular"
                          ? "bg-amber-400 text-amber-950"
                          : flavor.tag === "New"
                          ? "bg-emerald-400 text-emerald-950"
                          : flavor.tag === "Seasonal"
                          ? "bg-rose-500 text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {flavor.tag || "Artisan"}
                    </span>

                    <span className="font-extrabold text-[hsl(var(--berry))] text-base sm:text-lg bg-pink-50/90 px-3 py-1 rounded-full border border-pink-100 shadow-2xs">
                      {formatPrice(flavor.price)}
                    </span>
                  </div>

                  {/* FLAVOR PHOTO */}
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden my-2.5 shadow-inner bg-pink-50/30">
                    <Image
                      src={flavor.image}
                      alt={flavor.name}
                      fill
                      sizes="(max-width: 768px) 240px, 280px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                  </div>

                  {/* DETAILS & ACTIONS */}
                  <div>
                    <h3 className="font-extrabold text-lg sm:text-xl text-[hsl(var(--charcoal))] truncate">
                      {flavor.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 line-clamp-1 mt-0.5">
                      {flavor.description}
                    </p>

                    {/* ACTION BUTTON */}
                    <div className="mt-3.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => handleAddToCart(flavor, e)}
                        className={`flex-1 py-2.5 px-4 rounded-full font-bold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm ${
                          addedId === flavor.id
                            ? "bg-emerald-500 text-white shadow-emerald-500/30"
                            : isFront
                            ? "bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.02]"
                            : "bg-gray-100 text-gray-700 hover:bg-[hsl(var(--berry))] hover:text-white"
                        }`}
                      >
                        {addedId === flavor.id ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Added to Bag!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Add {formatPrice(flavor.price)}</span>
                          </>
                        )}
                      </button>

                      {flavor.slug && (
                        <Link
                          href={`/menu/${flavor.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="w-9 h-9 rounded-full bg-gray-100 hover:bg-pink-100 hover:text-[hsl(var(--berry))] text-gray-600 flex items-center justify-center transition shrink-0"
                          title="View flavor recipe & details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* QUICK FLAVOR SELECTOR PILLS */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6">
        <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          Quick Jump to Flavor
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {flavors.map((flavor, index) => {
            const isSelected = activeIndex === index;
            return (
              <button
                key={flavor.id}
                type="button"
                onClick={() => rotateTo(index)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white shadow-md shadow-pink-500/25 scale-105"
                    : "bg-white/80 hover:bg-white text-gray-700 border border-black/5 hover:border-pink-200"
                }`}
              >
                <span>🍨</span>
                <span>{flavor.name}</span>
                <span className="opacity-80 text-[10px]">
                  ({formatPrice(flavor.price)})
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
