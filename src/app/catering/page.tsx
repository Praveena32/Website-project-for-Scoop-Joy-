import Link from "next/link";
import { ArrowLeft, Sparkles, PartyPopper } from "lucide-react";
import { CateringBookingSection } from "@/components/CateringBookingSection";
import { CartButton } from "@/components/CartButton";

export const metadata = {
  title: "Vintage Ice Cream Cart Catering | Scoop & Joy",
  description:
    "Book the Scoop & Joy vintage ice cream cart for weddings, birthdays, and corporate events in Colombo.",
};

export default function CateringPage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[hsl(var(--berry))] transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl">🍦</span>
                <span className="font-[family-name:var(--font-nunito)] font-extrabold text-xl tracking-tight hidden sm:block">
                  Scoop & Joy
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/custom-sundae"
                className="hidden sm:inline-block text-sm font-semibold text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                Sundae Studio
              </Link>
              <Link
                href="/book-table"
                className="hidden sm:inline-block text-sm font-semibold text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                Book a Table
              </Link>
              <CartButton />
            </div>
          </div>
        </div>
      </header>

      <main className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <CateringBookingSection />
      </main>
    </div>
  );
}
