"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { createCheckoutSession } from "@/app/actions/create-checkout-session";

export default function OrderPage() {
  const { items, itemCount, subtotal, updateQuantity, removeItem } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("15");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const { url } = await createCheckoutSession({
        items,
        customerName: name,
        customerPhone: phone,
        pickupTime,
        notes,
      });

      if (url) {
        window.location.href = url;
      } else {
        throw new Error("Failed to create checkout session");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;
    if (!name.trim() || !phone.trim()) {
      setError("Please fill in your Name and Phone Number to order via WhatsApp.");
      return;
    }

    const pickupTimeText =
      pickupTime === "15"
        ? "ASAP (~15 mins)"
        : pickupTime === "30"
        ? "In 30 minutes"
        : pickupTime === "45"
        ? "In 45 minutes"
        : "In 1 hour";

    const itemsList = items
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} (${formatPrice(item.price * item.quantity)})`
      )
      .join("\n");

    const total = subtotal * 1.08;

    const message = `🍨 *NEW SCOOP & JOY ORDER* 🍨
----------------------------------
👤 *Customer:* ${name}
📞 *Phone:* ${phone}
⏰ *Pickup Time:* ${pickupTimeText}
📍 *Location:* Downtown Scoop Parlour, 123 Sweet Street, Colombo 03

🛒 *ORDER ITEMS:*
${itemsList}

----------------------------------
💵 *Subtotal:* ${formatPrice(subtotal)}
🧾 *Est. Tax (8%):* ${formatPrice(subtotal * 0.08)}
✨ *TOTAL AMOUNT:* ${formatPrice(total)}
${notes ? `📝 *Notes:* ${notes}` : ""}
----------------------------------
Please confirm my pickup order. Thank you! 🍦`;

    const parlourNumber = "94112345678";
    const whatsappUrl = `https://wa.me/${parlourNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[hsl(var(--cream))]">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center">
            <Link
              href="/menu"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[hsl(var(--berry))]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Menu
            </Link>
          </div>
        </header>

        <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mb-6" />
          <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">
            Looks like you haven’t added any scoops yet.
          </p>
          <Link
            href="/menu"
            className="bg-[hsl(var(--berry))] text-white px-8 py-3.5 rounded-full font-semibold"
          >
            Browse Flavors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] pb-32 md:pb-16">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/menu"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[hsl(var(--berry))]"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
            <h1 className="font-bold text-lg">Your Order ({itemCount})</h1>
            <div className="w-24" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-3xl border border-black/5 overflow-hidden">
              <div className="p-6 border-b border-black/5">
                <h2 className="font-bold text-xl">Your Scoops</h2>
              </div>
              <ul className="divide-y divide-black/5">
                {items.map((item) => (
                  <li key={item.id} className="p-5 flex gap-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-3">
                        <div>
                          <h3 className="font-semibold truncate">{item.name}</h3>
                          <p className="text-sm text-[hsl(var(--berry))] font-medium mt-0.5">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-500 transition"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <form
              id="order-form"
              onSubmit={handlePlaceOrder}
              className="bg-white rounded-3xl border border-black/5 p-6 space-y-5"
            >
              <h2 className="font-bold text-xl mb-2">Pickup Details</h2>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--berry))]/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--berry))]/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Preferred Pickup Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--berry))]/30 appearance-none bg-white"
                  >
                    <option value="15">ASAP (~15 min)</option>
                    <option value="30">In 30 minutes</option>
                    <option value="45">In 45 minutes</option>
                    <option value="60">In 1 hour</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Special Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Extra napkins, no cherry, etc."
                  className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--berry))]/30 resize-none"
                />
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm">
                  {error}
                </div>
              )}
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-black/5 p-6 sticky top-28">
              <h2 className="font-bold text-xl mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (estimated)</span>
                  <span className="font-medium">
                    {formatPrice(subtotal * 0.08)}
                  </span>
                </div>
                <div className="border-t border-black/5 pt-3 flex justify-between text-base font-bold">
                  <span>Total</span>
                  <span className="text-[hsl(var(--berry))]">
                    {formatPrice(subtotal * 1.08)}
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-[hsl(var(--mint))]/50 flex gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[hsl(var(--berry))] shrink-0" />
                <div>
                  <p className="font-medium">Pickup at</p>
                  <p className="text-gray-600">Downtown Scoop Shop</p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    123 Sweet Street
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {/* WHATSAPP 1-TAP ORDER */}
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-full font-extrabold text-base hover:shadow-xl hover:shadow-emerald-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Order via WhatsApp · {formatPrice(subtotal * 1.08)}</span>
                </button>

                {/* STRIPE CARD CHECKOUT */}
                <button
                  type="submit"
                  form="order-form"
                  disabled={isSubmitting}
                  className="w-full bg-[hsl(var(--berry))] text-white py-3.5 rounded-full font-bold text-sm hover:bg-[hsl(var(--raspberry))] transition shadow-md shadow-[hsl(var(--berry))]/25 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Redirecting to Payment...</span>
                    </>
                  ) : (
                    <>Pay with Card / Stripe</>
                  )}
                </button>
              </div>

              <p className="mt-4 text-xs text-center text-gray-500">
                Choose WhatsApp for instant cash-on-pickup or Stripe for secure online card payment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-black/10 p-3 flex gap-2">
        <button
          type="button"
          onClick={handleWhatsAppOrder}
          className="flex-1 bg-emerald-600 text-white py-3.5 rounded-2xl font-bold text-xs shadow-md flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp ({formatPrice(subtotal * 1.08)})</span>
        </button>
        <button
          type="submit"
          form="order-form"
          disabled={isSubmitting}
          className="flex-1 bg-[hsl(var(--berry))] text-white py-3.5 rounded-2xl font-bold text-xs shadow-md disabled:opacity-60 flex items-center justify-center gap-1.5"
        >
          {isSubmitting ? "Processing..." : "Pay Card"}
        </button>
      </div>
    </div>
  );
}
