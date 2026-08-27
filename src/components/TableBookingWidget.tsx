"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  Heart,
  Phone,
  Mail,
  User,
  MapPin,
  PartyPopper,
  Coffee,
  Sun,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { triggerConfetti } from "./ConfettiEffect";

type SeatingZone = "lounge" | "patio" | "counter" | "party";

interface BookingFormState {
  date: string;
  time: string;
  guests: number;
  seatingZone: SeatingZone;
  name: string;
  phone: string;
  email: string;
  occasion: string;
  specialRequests: string;
  addons: string[];
}

const SEATING_ZONES = [
  {
    id: "lounge" as SeatingZone,
    title: "Indoor Velvet Lounge",
    subtitle: "AC, cozy pastel booths & mellow music",
    icon: "🛋️",
    badge: "Most Popular",
    color: "border-pink-300 bg-pink-50/50",
  },
  {
    id: "patio" as SeatingZone,
    title: "Garden Patio & Terrace",
    subtitle: "Sunlit open-air garden & fairy lights",
    icon: "🌿",
    badge: "Pet Friendly",
    color: "border-emerald-300 bg-emerald-50/50",
  },
  {
    id: "counter" as SeatingZone,
    title: "Artisan Scoop Bar",
    subtitle: "Watch gelato handcrafted & served live",
    icon: "🍨",
    badge: "Front Row",
    color: "border-amber-300 bg-amber-50/50",
  },
  {
    id: "party" as SeatingZone,
    title: "Celebration Booth",
    subtitle: "Spacious booth for birthdays & groups",
    icon: "🎈",
    badge: "Great for Groups",
    color: "border-purple-300 bg-purple-50/50",
  },
];

const TIME_SLOTS = [
  "11:30 AM",
  "12:45 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
  "06:30 PM",
  "07:45 PM",
  "09:00 PM",
  "10:15 PM",
];

const ADDONS = [
  {
    id: "tasting-flight",
    label: "Ice Cream Flight Tasting Board",
    desc: "4 mini scoops + artisanal waffle crisps",
    price: "Rs. 950",
    icon: "🍨",
  },
  {
    id: "birthday-candle",
    label: "Birthday Sparkler & Joy Note",
    desc: "Sparkling candle topper on your favourite scoop",
    price: "Free",
    icon: "🎂",
  },
  {
    id: "puppy-cup",
    label: "Puppy Ice Cream Cup",
    desc: "Dog-friendly whipped coconut & peanut swirl",
    price: "Rs. 350",
    icon: "🐾",
  },
];

export function TableBookingWidget({ isCompact = false }: { isCompact?: boolean }) {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState<BookingFormState>({
    date: today,
    time: "05:00 PM",
    guests: 2,
    seatingZone: "lounge",
    name: "",
    phone: "",
    email: "",
    occasion: "Casual Hangout",
    specialRequests: "",
    addons: [],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<any | null>(null);

  const toggleAddon = (id: string) => {
    setForm((prev) => ({
      ...prev,
      addons: prev.addons.includes(id)
        ? prev.addons.filter((a) => a !== id)
        : [...prev.addons, id],
    }));
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const bookingRef = `SJ-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingConfirmed({
        ...form,
        bookingRef,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });
      triggerConfetti();
    }, 900);
  };

  const resetBooking = () => {
    setBookingConfirmed(null);
    setForm({
      date: today,
      time: "05:00 PM",
      guests: 2,
      seatingZone: "lounge",
      name: "",
      phone: "",
      email: "",
      occasion: "Casual Hangout",
      specialRequests: "",
      addons: [],
    });
  };

  const selectedZoneData = SEATING_ZONES.find((z) => z.id === form.seatingZone);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        {!bookingConfirmed ? (
          <motion.form
            key="booking-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleBooking}
            className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 border border-black/5 shadow-2xl shadow-pink-500/5"
          >
            {/* FORM HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-black/5">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-pink-100/80 text-[hsl(var(--berry))] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Instant Table Confirmation</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-[family-name:var(--font-nunito)] text-[hsl(var(--charcoal))]">
                  Reserve a Scoop Lounge Table
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Enjoy freshly scooped artisan ice cream in our vibrant indoor parlour or sunlit terrace.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-100 shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>No reservation fees</span>
              </div>
            </div>

            <div className="mt-8 space-y-8">
              {/* 1. SEATING ZONE */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span>1. Choose Your Vibe & Seating Area</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SEATING_ZONES.map((zone) => {
                    const isSelected = form.seatingZone === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setForm({ ...form, seatingZone: zone.id })}
                        className={`p-4 rounded-2xl text-left border-2 transition-all duration-200 flex items-start gap-3.5 relative overflow-hidden ${
                          isSelected
                            ? "border-[hsl(var(--berry))] bg-pink-50/60 shadow-md shadow-pink-500/10 scale-[1.01]"
                            : "border-black/5 bg-gray-50/60 hover:bg-white hover:border-gray-300"
                        }`}
                      >
                        <span className="text-3xl">{zone.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-bold text-sm text-[hsl(var(--charcoal))]">
                              {zone.title}
                            </h4>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white text-gray-600 border border-black/5 shadow-2xs">
                              {zone.badge}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                            {zone.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. DATE, TIME & GUESTS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* DATE */}
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[hsl(var(--berry))]" />
                    Date
                  </label>
                  <input
                    type="date"
                    min={today}
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 focus:outline-none bg-white font-medium text-sm"
                  />
                </div>

                {/* TIME SLOT */}
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[hsl(var(--berry))]" />
                    Time Slot
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 focus:outline-none bg-white font-medium text-sm"
                  >
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* NUMBER OF GUESTS */}
                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[hsl(var(--berry))]" />
                    Guests
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, guests: Math.max(1, form.guests - 1) })}
                      className="w-11 h-11 rounded-2xl border border-black/10 flex items-center justify-center font-bold text-lg hover:bg-gray-100 active:scale-95 transition bg-white"
                    >
                      -
                    </button>
                    <div className="flex-1 text-center py-2.5 px-3 bg-white rounded-2xl border border-black/10 font-bold text-sm">
                      {form.guests} {form.guests === 1 ? "Person" : "People"} 🍨
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, guests: Math.min(12, form.guests + 1) })}
                      className="w-11 h-11 rounded-2xl border border-black/10 flex items-center justify-center font-bold text-lg hover:bg-gray-100 active:scale-95 transition bg-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* 3. OPTIONAL EXPERIENCES & ADDONS */}
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <PartyPopper className="w-4 h-4 text-[hsl(var(--berry))]" />
                  <span>Enhance Your Visit (Optional Extras)</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ADDONS.map((item) => {
                    const isChecked = form.addons.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleAddon(item.id)}
                        className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${
                          isChecked
                            ? "border-[hsl(var(--berry))] bg-pink-50/70 shadow-sm"
                            : "border-black/5 bg-gray-50/60 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-2xl">{item.icon}</span>
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                              isChecked
                                ? "bg-[hsl(var(--berry))] text-white"
                                : "bg-gray-200/70 text-gray-600"
                            }`}
                          >
                            {item.price}
                          </span>
                        </div>
                        <div className="mt-2">
                          <p className="font-bold text-xs text-[hsl(var(--charcoal))]">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. GUEST CONTACT INFO */}
              <div className="pt-4 border-t border-black/5">
                <label className="block text-sm font-bold text-gray-800 mb-3">
                  <span>Guest Details</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kasun Fernando"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 focus:outline-none bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 077 123 4567"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 focus:outline-none bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Occasion
                    </label>
                    <select
                      value={form.occasion}
                      onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 focus:outline-none bg-white text-sm"
                    >
                      <option value="Casual Hangout">🍨 Casual Scoop Hangout</option>
                      <option value="Ice Cream Date">💖 Ice Cream Date Night</option>
                      <option value="Birthday Celebration">🎂 Birthday Party</option>
                      <option value="Family Treat">👨‍👩‍👧 Family Outing</option>
                      <option value="Tasting & Dessert">✨ Tasting & Dessert Session</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      Special Requests (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. window booth, anniversary note"
                      value={form.specialRequests}
                      onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-black/10 focus:ring-2 focus:ring-[hsl(var(--berry))]/30 focus:outline-none bg-white text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-[hsl(var(--berry))] via-pink-600 to-[hsl(var(--raspberry))] text-white font-bold text-lg shadow-xl shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Confirming Your Table...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Table Reservation</span>
                      <span className="text-xl">✨</span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-500 mt-3 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Instant confirmation SMS & email will be sent to your phone.
                </p>
              </div>
            </div>
          </motion.form>
        ) : (
          /* CONFIRMATION CARD */
          <motion.div
            key="confirmation-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-black/5 shadow-2xl shadow-pink-500/10 text-center relative overflow-hidden"
          >
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-100/60 rounded-full blur-2xl" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-amber-100/60 rounded-full blur-2xl" />

            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center text-3xl shadow-lg shadow-pink-500/30 mb-6">
              🍨
            </div>

            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[hsl(var(--berry))] bg-pink-100/80 px-4 py-1.5 rounded-full mb-3">
              Table Reserved Successfully
            </span>

            <h3 className="text-3xl sm:text-4xl font-extrabold font-[family-name:var(--font-nunito)] text-[hsl(var(--charcoal))]">
              We Can&apos;t Wait to Scoop for You, {bookingConfirmed.name}!
            </h3>

            <p className="text-gray-600 mt-2 max-w-md mx-auto">
              Your table at <strong className="text-black">Downtown Scoop Parlour & Garden</strong> is confirmed.
            </p>

            {/* RESERVATION SUMMARY BOX */}
            <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-pink-50/60 via-[hsl(var(--cream))] to-amber-50/40 border border-pink-100 text-left max-w-lg mx-auto space-y-3.5">
              <div className="flex justify-between items-center pb-3 border-b border-black/5 text-sm">
                <span className="text-gray-500">Booking Reference</span>
                <span className="font-mono font-extrabold text-[hsl(var(--berry))] text-base">
                  {bookingConfirmed.bookingRef}
                </span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Date & Time</span>
                <span className="font-bold text-gray-800">
                  {bookingConfirmed.date} at {bookingConfirmed.time}
                </span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Party Size</span>
                <span className="font-bold text-gray-800">
                  {bookingConfirmed.guests} Guests
                </span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Seating Area</span>
                <span className="font-bold text-gray-800 flex items-center gap-1">
                  <span>{selectedZoneData?.icon}</span>
                  <span>{selectedZoneData?.title}</span>
                </span>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Occasion</span>
                <span className="font-bold text-gray-800">
                  {bookingConfirmed.occasion}
                </span>
              </div>

              {bookingConfirmed.addons.length > 0 && (
                <div className="pt-2 border-t border-black/5 text-xs text-pink-900">
                  <span className="font-bold">Add-ons selected: </span>
                  {bookingConfirmed.addons.join(", ")}
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetBooking}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
              >
                <RefreshCw className="w-4 h-4" />
                Book Another Table
              </button>

              <a
                href="/menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-[hsl(var(--berry))] to-[hsl(var(--raspberry))] text-white shadow-lg shadow-pink-500/20 hover:opacity-95 transition"
              >
                <span>Browse Menu Flavors</span>
                <span>🍦</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
