import Link from "next/link";
import { ArrowLeft, Sparkles, MapPin, Clock, ShieldCheck, Heart } from "lucide-react";
import { TableBookingWidget } from "@/components/TableBookingWidget";
import { CartButton } from "@/components/CartButton";

export const metadata = {
  title: "Book a Table | Scoop & Joy Artisan Parlour",
  description:
    "Reserve your table at Scoop & Joy. Choose indoor velvet booths or sunlit garden patio for delicious artisan scoops.",
};

export default function BookTablePage() {
  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] relative overflow-hidden">
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none" />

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
                href="/menu"
                className="hidden sm:inline-block text-sm font-semibold text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                Menu
              </Link>
              <CartButton />
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white/80 backdrop-blur border border-pink-200 text-[hsl(var(--berry))] shadow-sm mb-4">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Dine-In & Lounge Experience</span>
          </div>

          <h1 className="font-[family-name:var(--font-nunito)] text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance text-[hsl(var(--charcoal))]">
            Reserve Your Sweet Table
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Whether it&apos;s an ice cream date, a celebration with friends, or a cozy dessert afternoon, we have the perfect booth waiting for you.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[hsl(var(--berry))]" />
              <span>123 Sweet Street, Colombo 03</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>Open Daily 11:00 AM – 11:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Free instant reservation</span>
            </div>
          </div>
        </div>

        {/* BOOKING WIDGET */}
        <TableBookingWidget />
      </main>
    </div>
  );
}
