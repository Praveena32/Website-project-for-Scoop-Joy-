"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  PartyPopper,
  Calendar,
  Users,
  MapPin,
  Check,
  Send,
  Phone,
  CheckCircle2,
  Clock,
  Heart,
  MessageCircle,
} from "lucide-react";
import { formatPrice } from "@/lib/format";
import { triggerConfetti } from "./ConfettiEffect";

const PACKAGES = [
  {
    id: "birthday",
    name: "Birthday & Garden Party Cart",
    servings: "Up to 50 Guests",
    price: 35000,
    icon: "🎈",
    badge: "Popular for Birthdays",
    features: [
      "Vintage Pastel Ice Cream Cart",
      "4 Artisan Flavors of your choice",
      "Fresh Waffle Cones & Paper Cups",
      "1 Dedicated Uniformed Scoop Master",
      "2 Hours of Live Scooping Service",
    ],
  },
  {
    id: "wedding",
    name: "Wedding & Elegant Soirée Cart",
    servings: "Up to 150 Guests",
    price: 75000,
    icon: "💍",
    badge: "Most Loved for Weddings",
    features: [
      "Deluxe Floral & Striped Vintage Cart",
      "6 Handcrafted Artisan Flavors",
      "Warm Belgian Fudge & Caramel Drizzle Bar",
      "Crispy Waffle Bowls & Topping Station",
      "2 Dedicated Professional Scoop Masters",
      "3 Hours of Unlimited Live Scooping",
    ],
  },
  {
    id: "corporate",
    name: "Corporate & Grand Gala Station",
    servings: "200+ Guests",
    price: 120000,
    icon: "🏢",
    badge: "Grand Events & Festivals",
    features: [
      "Twin Vintage Carts or Live Gelato Bar",
      "All 8 Signature Scoop & Joy Flavors",
      "Custom Branded Cart Signage & Cups",
      "Full Artisan Sundae & Tasting Station",
      "3 Dedicated Scoop Masters",
      "4 Hours of Continuous Live Service",
    ],
  },
];

export function CateringBookingSection() {
  const [selectedPkg, setSelectedPkg] = useState<string>("birthday");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("50");
  const [eventLocation, setEventLocation] = useState("Colombo");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientNotes, setClientNotes] = useState("");
  const [isSent, setIsSent] = useState(false);

  const activePackage = PACKAGES.find((p) => p.id === selectedPkg) || PACKAGES[0];

  const handleWhatsAppInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    triggerConfetti();
    setIsSent(true);

    const message = `🎉 *VINTAGE ICE CREAM CART CATERING INQUIRY* 🎉
----------------------------------
👤 *Host Name:* ${clientName || "Event Host"}
📞 *Phone:* ${clientPhone || "Provided"}
📅 *Event Date:* ${eventDate || "Upcoming"}
👥 *Guest Count:* ${guestCount} Guests
📍 *Event Location:* ${eventLocation}
🎪 *Selected Package:* ${activePackage.name} (${formatPrice(activePackage.price)})
${clientNotes ? `📝 *Special Requests:* ${clientNotes}` : ""}
----------------------------------
Please check availability and send me full booking details. Thank you! 🍦`;

    const parlourNumber = "94112345678";
    const whatsappUrl = `https://wa.me/${parlourNumber}?text=${encodeURIComponent(message)}`;
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 600);
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold bg-pink-100 text-[hsl(var(--berry))] mb-3">
          <PartyPopper className="w-4 h-4 text-pink-600" />
          <span>Private Events & Catering</span>
        </div>
        <h2 className="font-[family-name:var(--font-nunito)] text-4xl sm:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
          Bring the Vintage Scoop Cart to Your Event
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Delight your guests with our iconic mobile ice cream cart, dedicated scoop masters, and fresh handcrafted flavours.
        </p>
      </div>

      {/* 3 PACKAGE TIERS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {PACKAGES.map((pkg) => {
          const isSelected = selectedPkg === pkg.id;
          return (
            <div
              key={pkg.id}
              onClick={() => setSelectedPkg(pkg.id)}
              className={`bg-white rounded-[2.2rem] p-7 border-2 transition-all duration-300 flex flex-col justify-between cursor-pointer relative ${
                isSelected
                  ? "border-[hsl(var(--berry))] shadow-xl shadow-pink-500/10 scale-[1.02]"
                  : "border-black/5 shadow-sm hover:border-pink-200 hover:scale-[1.01]"
              }`}
            >
              {/* TOP BADGE */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-4xl">{pkg.icon}</span>
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                      isSelected
                        ? "bg-[hsl(var(--berry))] text-white"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="font-extrabold text-xl text-[hsl(var(--charcoal))]">
                  {pkg.name}
                </h3>
                <p className="text-xs text-gray-500 font-medium mt-1">
                  {pkg.servings}
                </p>

                <div className="my-5 pb-5 border-b border-black/5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[hsl(var(--berry))]">
                    {formatPrice(pkg.price)}
                  </span>
                  <span className="text-xs text-gray-400 block mt-0.5">
                    All inclusive package
                  </span>
                </div>

                <ul className="space-y-2.5 text-xs text-gray-700">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className={`mt-7 w-full py-3 rounded-full font-bold text-xs transition-all ${
                  isSelected
                    ? "bg-[hsl(var(--berry))] text-white shadow-md shadow-pink-500/25"
                    : "bg-gray-100 text-gray-700 hover:bg-pink-50"
                }`}
              >
                {isSelected ? "Selected Package ✓" : "Select Package"}
              </button>
            </div>
          );
        })}
      </div>

      {/* EVENT BOOKING / INQUIRY FORM */}
      <div className="bg-gradient-to-br from-pink-50/70 via-[hsl(var(--cream))] to-amber-50/50 rounded-[2.5rem] p-8 md:p-12 border border-pink-100 shadow-xl">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-[family-name:var(--font-nunito)] text-[hsl(var(--charcoal))]">
              Reserve the Cart for {activePackage.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Estimated Investment: <strong className="text-[hsl(var(--berry))]">{formatPrice(activePackage.price)}</strong> • Instant date checking via WhatsApp
            </p>
          </div>

          <form onSubmit={handleWhatsAppInquiry} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dilshan Perera"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Contact Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 077 123 4567"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Target Event Date *
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Event Location / City *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Colombo 07, Mount Lavinia, Kandy"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 bg-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Special Requests or Custom Branding Notes
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Wedding theme colors, specific flavour requests, birthday banner..."
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 bg-white text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white font-extrabold text-base sm:text-lg shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Cart Booking Inquiry on WhatsApp</span>
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
