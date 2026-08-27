import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllFlavors } from "@/lib/data";
import { MenuFilters } from "@/components/MenuFilters";
import { CartButton } from "@/components/CartButton";
import { CylindricalFlavorCarousel } from "@/components/CylindricalFlavorCarousel";

export const metadata = {
  title: "Menu | Scoop & Joy",
  description: "Explore our full range of handcrafted ice cream flavors in 360 degrees.",
};

export default async function MenuPage() {
  const flavors = await getAllFlavors();

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))]">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[hsl(var(--berry))] transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Link>
              <Link href="/" className="flex items-center gap-2">
                <span className="text-2xl">🍦</span>
                <span className="font-[family-name:var(--font-nunito)] font-extrabold text-xl tracking-tight hidden sm:block">
                  Scoop & Joy
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/book-table"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full border border-pink-200 bg-pink-50 text-[hsl(var(--berry))] hover:bg-pink-100 transition"
              >
                <span>Book a Table</span>
              </Link>
              <CartButton />
            </div>
          </div>
        </div>
      </header>

      {/* 3D 360 CYLINDER CAROUSEL */}
      <section className="bg-gradient-to-b from-white/70 to-transparent pt-8 pb-4">
        <CylindricalFlavorCarousel flavors={flavors} />
      </section>

      <section className="pt-8 pb-8 md:pt-12 md:pb-12 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-pink-100 text-[hsl(var(--berry))] mb-3">
            <span>🍨 Full Interactive Catalog</span>
          </div>
          <h1 className="font-[family-name:var(--font-nunito)] text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
            Filter & Search Flavors
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl">
            Find the exact taste, allergen profile, or seasonal specialty you are craving.
          </p>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MenuFilters flavors={flavors} />
        </div>
      </section>
    </div>
  );
}
