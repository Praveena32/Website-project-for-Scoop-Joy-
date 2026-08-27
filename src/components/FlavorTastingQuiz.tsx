"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Heart, Plus, Check, ArrowRight, RotateCw } from "lucide-react";
import type { Flavor } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

type Props = {
  flavors: Flavor[];
};

interface Question {
  id: number;
  question: string;
  options: { label: string; icon: string; flavorIndex: number }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What vibe matches your current mood?",
    options: [
      { label: "Cozy & decadent sweet", icon: "🍫", flavorIndex: 0 }, // Caramel
      { label: "Earthy, calm & zen", icon: "🍵", flavorIndex: 1 }, // Matcha
      { label: "Sunny, vibrant & fruity", icon: "🍓", flavorIndex: 2 }, // Strawberry
      { label: "Intense & rich dark cocoa", icon: "🌰", flavorIndex: 3 }, // Dark chocolate
    ],
  },
  {
    id: 2,
    question: "How do you prefer your ice cream served?",
    options: [
      { label: "Crispy freshly baked waffle cone", icon: "🧇", flavorIndex: 0 },
      { label: "Double scoop in a chill cup", icon: "🍨", flavorIndex: 5 }, // Pistachio
      { label: "Dessert tasting flight with toppings", icon: "✨", flavorIndex: 6 }, // Mango
      { label: "Loaded with crunchy cookie crumbs", icon: "🍪", flavorIndex: 7 }, // Cookies
    ],
  },
];

export function FlavorTastingQuiz({ flavors }: Props) {
  const { addItem } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [matchedFlavor, setMatchedFlavor] = useState<Flavor | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  const startQuiz = () => {
    setCurrentStep(0);
    setMatchedFlavor(null);
    setIsOpen(true);
  };

  const handleSelectOption = (flavorIdx: number) => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Pick matched flavor
      const matched = flavors[flavorIdx % flavors.length] || flavors[0];
      setMatchedFlavor(matched);
    }
  };

  const handleAddMatched = () => {
    if (!matchedFlavor) return;
    addItem({
      id: matchedFlavor.id,
      name: matchedFlavor.name,
      price: matchedFlavor.price,
      image: matchedFlavor.image,
      slug: matchedFlavor.slug,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1600);
  };

  return (
    <>
      {/* FLOATING QUIZ PROMPT BANNER */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white py-4 px-4 sm:px-6 shadow-lg relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-bounce">🍨</span>
            <div>
              <p className="font-extrabold text-sm sm:text-base">
                Can&apos;t decide which flavour to choose?
              </p>
              <p className="text-xs text-pink-100 font-light">
                Take our 10-second Flavor Match Quiz & find your signature scoop!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startQuiz}
            className="px-5 py-2 rounded-full bg-white text-[hsl(var(--berry))] font-extrabold text-xs sm:text-sm hover:bg-pink-50 shadow-md hover:scale-105 active:scale-95 transition-all shrink-0"
          >
            Find My Scoop Match ✨
          </button>
        </div>
      </div>

      {/* QUIZ MODAL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-2xl border border-pink-100 overflow-hidden"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition"
                aria-label="Close quiz"
              >
                <X className="w-4 h-4" />
              </button>

              {!matchedFlavor ? (
                <div>
                  <div className="text-center mb-6">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[hsl(var(--berry))] bg-pink-100 px-3 py-1 rounded-full">
                      Step {currentStep + 1} of {QUESTIONS.length}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-[family-name:var(--font-nunito)] text-[hsl(var(--charcoal))] mt-2">
                      {QUESTIONS[currentStep].question}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {QUESTIONS[currentStep].options.map((opt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelectOption(opt.flavorIndex)}
                        className="w-full p-4 rounded-2xl border-2 border-black/5 hover:border-[hsl(var(--berry))] bg-pink-50/30 hover:bg-pink-50 text-left transition-all flex items-center gap-3.5 group"
                      >
                        <span className="text-3xl group-hover:scale-110 transition-transform">
                          {opt.icon}
                        </span>
                        <span className="font-bold text-sm text-[hsl(var(--charcoal))] group-hover:text-[hsl(var(--berry))]">
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center text-3xl shadow-lg shadow-pink-500/25 mb-4">
                    🎉
                  </div>

                  <span className="text-xs font-extrabold uppercase tracking-widest text-[hsl(var(--berry))] bg-pink-100 px-3 py-1 rounded-full">
                    Your Perfect Match Is Here!
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-extrabold font-[family-name:var(--font-nunito)] text-[hsl(var(--charcoal))] mt-2">
                    {matchedFlavor.name}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    {matchedFlavor.description}
                  </p>

                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden my-4 border-2 border-pink-100 shadow-md">
                    <Image
                      src={matchedFlavor.image}
                      alt={matchedFlavor.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 right-3 bg-[hsl(var(--berry))] text-white font-extrabold text-xs px-3 py-1 rounded-full shadow">
                      {formatPrice(matchedFlavor.price)}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 mt-4">
                    <button
                      type="button"
                      onClick={handleAddMatched}
                      className={`flex-1 py-3 px-5 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                        isAdded
                          ? "bg-emerald-500 text-white"
                          : "bg-[hsl(var(--berry))] text-white hover:bg-[hsl(var(--raspberry))] shadow-lg shadow-pink-500/20"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Your Order!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Add to Order · {formatPrice(matchedFlavor.price)}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMatchedFlavor(null);
                        setCurrentStep(0);
                      }}
                      className="px-4 py-3 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-bold transition flex items-center justify-center gap-1"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Retake</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
