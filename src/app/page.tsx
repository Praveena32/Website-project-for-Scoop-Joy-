import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MapPin,
  Clock,
  Star,
  ShoppingBag,
  Sparkles,
  Calendar,
  Heart,
  Coffee,
  CheckCircle2,
  Phone,
  RotateCw,
} from "lucide-react";
import {
  getFeaturedFlavors,
  getFlavorOfTheDay,
  getPrimaryLocation,
  getParlourPhotos,
  getAllFlavors,
} from "@/lib/data";
import { FlavorCard } from "@/components/FlavorCard";
import { CartButton } from "@/components/CartButton";
import { ParlourGallery } from "@/components/ParlourGallery";
import { TableBookingWidget } from "@/components/TableBookingWidget";
import { CylindricalFlavorCarousel } from "@/components/CylindricalFlavorCarousel";
import { InteractiveHero } from "@/components/InteractiveHero";
import { FlavorTastingQuiz } from "@/components/FlavorTastingQuiz";
import { SundaeCustomizer } from "@/components/SundaeCustomizer";
import { TastingFlightBuilder } from "@/components/TastingFlightBuilder";
import { CateringBookingSection } from "@/components/CateringBookingSection";

export default async function HomePage() {
  const [allFlavors, flavorOfTheDay, location, parlourPhotos] = await Promise.all([
    getAllFlavors(),
    getFlavorOfTheDay(),
    getPrimaryLocation(),
    getParlourPhotos(),
  ]);

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] relative overflow-x-hidden">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl group-hover:rotate-12 transition-transform">
                🍦
              </span>
              <span className="font-[family-name:var(--font-nunito)] font-extrabold text-xl tracking-tight text-[hsl(var(--charcoal))]">
                Scoop <span className="text-[hsl(var(--berry))]">&</span> Joy
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold">
              <Link
                href="#carousel-menu"
                className="text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                3D Menu
              </Link>
              <Link
                href="#sundae-studio"
                className="text-gray-700 hover:text-[hsl(var(--berry))] transition flex items-center gap-1"
              >
                <span>Sundae Studio</span>
                <span className="text-[10px] bg-pink-100 text-[hsl(var(--berry))] font-extrabold px-1.5 py-0.2 rounded-full">New</span>
              </Link>
              <Link
                href="#parlour"
                className="text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                Our Parlour & Patio
              </Link>
              <Link
                href="#reservations"
                className="text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                Book a Table
              </Link>
              <Link
                href="#catering"
                className="text-gray-700 hover:text-[hsl(var(--berry))] transition flex items-center gap-1"
              >
                <span>Event Cart</span>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-1.5 py-0.2 rounded-full">Hire</span>
              </Link>
              <Link
                href="/menu"
                className="text-gray-700 hover:text-[hsl(var(--berry))] transition"
              >
                Menu
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/book-table"
                className="hidden lg:inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-full border border-pink-200 bg-pink-50/70 hover:bg-pink-100 text-[hsl(var(--berry))] transition"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Reserve Table</span>
              </Link>
              <CartButton />
            </div>
          </div>
        </div>
      </header>

      {/* INTERACTIVE HERO SECTION */}
      <InteractiveHero
        flavors={allFlavors}
        defaultFlavor={flavorOfTheDay}
        location={location}
      />

      {/* FLAVOR MATCH QUIZ PROMPT */}
      <FlavorTastingQuiz flavors={allFlavors} />

      {/* 3D 360-DEGREE CYLINDRICAL MENU CAROUSEL */}
      <section
        id="carousel-menu"
        className="py-16 md:py-24 bg-gradient-to-b from-white/90 via-pink-50/20 to-white/90 border-b border-black/5 relative overflow-hidden"
      >
        <CylindricalFlavorCarousel flavors={allFlavors} />
      </section>

      {/* INTERACTIVE SUNDAE STUDIO */}
      <section
        id="sundae-studio"
        className="py-20 md:py-28 bg-gradient-to-b from-white/80 via-amber-50/20 to-white/90 border-b border-black/5 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SundaeCustomizer flavors={allFlavors} />
        </div>
      </section>

      {/* 4-SCOOP TASTING FLIGHT PADDLE */}
      <section
        id="tasting-flight"
        className="py-20 md:py-28 bg-gradient-to-b from-amber-50/30 via-pink-50/20 to-white/90 border-b border-black/5 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TastingFlightBuilder flavors={allFlavors} />
        </div>
      </section>

      {/* ALL SCOOPS GRID */}
      <section id="flavors" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-pink-100/80 text-[hsl(var(--berry))] mb-3">
              <span>🍨 Fresh Daily Churn</span>
            </div>
            <h2 className="font-[family-name:var(--font-nunito)] text-4xl md:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
              Today’s Artisanal Scoops
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Handcrafted in small batches with whole milk, authentic vanilla, organic berries, and real cacao.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allFlavors.map((flavor, i) => (
              <FlavorCard key={flavor.id} flavor={flavor} index={i} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-bold text-lg text-[hsl(var(--berry))] hover:gap-3 transition-all group"
            >
              <span>Explore Full Filterable Menu</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* PARLOUR GALLERY (INTERIOR & EXTERIOR PHOTOS) */}
      <section
        id="parlour"
        className="py-20 md:py-28 bg-white/80 border-y border-black/5 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-amber-100/80 text-amber-800 mb-3">
              <span>📸 Ice Cream Parlour Atmosphere</span>
            </div>
            <h2 className="font-[family-name:var(--font-nunito)] text-4xl md:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
              Visit Our Scoop Parlour & Patio
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Take a visual tour through our cozy pastel parlour, sunny outdoor gelato terrace, and artisan scoop bar.
            </p>
          </div>

          {/* GALLERY COMPONENT */}
          <ParlourGallery photos={parlourPhotos} />
        </div>
      </section>

      {/* TABLE BOOKING SECTION */}
      <section id="reservations" className="py-20 md:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-50/40 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>Dine-In & Lounge Reservations</span>
            </div>
            <h2 className="font-[family-name:var(--font-nunito)] text-4xl md:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
              Book Your Table in Advance
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Reserve your favourite seating area — from romantic indoor velvet booths to open-air patio dining.
            </p>
          </div>

          {/* TABLE BOOKING WIDGET */}
          <TableBookingWidget />
        </div>
      </section>

      {/* VINTAGE CART CATERING & PRIVATE EVENTS */}
      <section
        id="catering"
        className="py-20 md:py-28 bg-gradient-to-b from-white/95 via-amber-50/20 to-white/95 border-t border-black/5 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CateringBookingSection />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-white/90 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-[family-name:var(--font-nunito)] text-4xl font-extrabold text-[hsl(var(--charcoal))]">
              Scoop in 3 Easy Steps
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Pick your flavors",
                desc: "Browse our 360° rotating menu and customize your scoop order or tasting flight.",
                icon: "🍨",
                color: "from-pink-500/10 to-rose-500/10 border-pink-200/60",
              },
              {
                step: "02",
                title: "We scoop it fresh",
                desc: "Every scoop is prepared the minute you confirm — with zero artificial additives.",
                icon: "✨",
                color: "from-amber-500/10 to-orange-500/10 border-amber-200/60",
              },
              {
                step: "03",
                title: "Dine in or grab & go",
                desc: "Relax in our parlour booth or pick up ready at our express counter in ~15 minutes.",
                icon: "🎉",
                color: "from-emerald-500/10 to-teal-500/10 border-emerald-200/60",
              },
            ].map((item) => (
              <div
                key={item.step}
                className={`text-center p-8 rounded-3xl bg-gradient-to-br ${item.color} border backdrop-blur-sm transition-all hover:scale-[1.02] shadow-sm`}
              >
                <div className="text-4xl mb-2">{item.icon}</div>
                <div className="text-5xl font-extrabold text-[hsl(var(--berry))]/20 mb-3">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2 text-[hsl(var(--charcoal))]">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1557142046-c704a3adf364?w=800&q=80"
                alt="Our ice cream kitchen"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-pink-100 text-[hsl(var(--berry))] mb-3">
                <Heart className="w-3.5 h-3.5 fill-[hsl(var(--berry))]" />
                <span>Our Pure Philosophy</span>
              </div>
              <h2 className="font-[family-name:var(--font-nunito)] text-4xl md:text-5xl font-extrabold tracking-tight text-[hsl(var(--charcoal))]">
                Made with real ingredients.
                <br />
                <span className="text-[hsl(var(--berry))]">Zero shortcuts.</span>
              </h2>
              <p className="mt-6 text-lg text-gray-700 leading-relaxed">
                We started Scoop & Joy because dessert should bring uncompromised joy. Every batch is crafted in small quantities, utilizing fresh farm dairy, real fruits, and single-origin Madagascar vanilla beans.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className="inline-flex items-center gap-2 font-bold bg-[hsl(var(--berry))] text-white px-6 py-3 rounded-full hover:bg-[hsl(var(--raspberry))] transition shadow-lg shadow-pink-500/20"
                >
                  <span>Explore the Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/book-table"
                  className="inline-flex items-center gap-2 font-bold bg-white text-gray-800 border border-black/10 px-6 py-3 rounded-full hover:bg-gray-50 transition"
                >
                  <Calendar className="w-4 h-4 text-[hsl(var(--berry))]" />
                  <span>Reserve a Table</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section id="locations" className="py-20 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-nunito)] text-4xl font-extrabold text-[hsl(var(--charcoal))]">
              Visit Us in Person
            </h2>
            <p className="mt-3 text-gray-600">
              Come relax in our parlour or pick up fresh scoops
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50/60 via-[hsl(var(--cream))] to-amber-50/40 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center justify-between border border-pink-100 shadow-sm">
            <div className="flex-1">
              <span className="inline-block text-xs font-bold text-[hsl(var(--berry))] uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full mb-2">
                Flagship Parlour & Garden
              </span>
              <h3 className="text-3xl font-extrabold text-[hsl(var(--charcoal))]">
                {location.name}
              </h3>
              <div className="mt-4 space-y-2.5 text-gray-700">
                <p className="flex items-center gap-2.5 font-medium">
                  <MapPin className="w-4 h-4 text-[hsl(var(--berry))]" />
                  {location.address}
                </p>
                <p className="flex items-center gap-2.5 font-medium">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  {location.hours}
                </p>
                <p className="flex items-center gap-2.5 font-medium">
                  <Phone className="w-4 h-4 text-indigo-600" />
                  +94 11 234 5678 · Inquiries & Parties
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/book-table"
                  className="bg-[hsl(var(--berry))] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md shadow-pink-500/25 hover:bg-[hsl(var(--raspberry))] transition"
                >
                  Book a Table
                </Link>
                <Link
                  href="/order"
                  className="bg-white border border-pink-200 text-[hsl(var(--berry))] px-6 py-3 rounded-full font-bold text-sm hover:bg-pink-50 transition"
                >
                  Order for Pickup
                </Link>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-3 rounded-full font-semibold text-sm transition"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* AESTHETIC SHOP PREVIEW */}
            <div className="w-full md:w-96 relative aspect-[16/10] rounded-3xl overflow-hidden shadow-lg border-2 border-white">
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
                alt="Scoop & Joy Ice Cream Storefront"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-4 text-white">
                <span className="text-xs font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-pink-300" />
                  123 Sweet Street, Colombo 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[hsl(var(--charcoal))] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 text-2xl font-extrabold font-[family-name:var(--font-nunito)]">
                <span>🍦</span> Scoop & Joy
              </div>
              <p className="mt-4 text-white/70 max-w-sm text-sm leading-relaxed">
                Handcrafted small-batch ice cream parlour and sunlit garden terrace.
                Made with pure love and real ingredients in Colombo.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="text-xs bg-white/10 px-3 py-1.5 rounded-full text-white/80">
                  🍨 8 Artisan Flavors
                </span>
                <span className="text-xs bg-white/10 px-3 py-1.5 rounded-full text-white/80">
                  🌿 Garden Patio
                </span>
                <span className="text-xs bg-white/10 px-3 py-1.5 rounded-full text-white/80">
                  🛋️ Velvet Lounge
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/90">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>
                  <Link href="/menu" className="hover:text-pink-300 transition">
                    Flavour Menu
                  </Link>
                </li>
                <li>
                  <Link href="/custom-sundae" className="hover:text-pink-300 transition flex items-center gap-1.5">
                    <span>Sundae Studio</span>
                    <span className="text-[10px] bg-pink-500/50 text-pink-200 px-1.5 py-0.2 rounded-full">New</span>
                  </Link>
                </li>
                <li>
                  <Link href="/tasting-flight" className="hover:text-pink-300 transition flex items-center gap-1.5">
                    <span>Tasting Flight</span>
                    <span className="text-[10px] bg-amber-500/50 text-amber-200 px-1.5 py-0.2 rounded-full">Rs. 950</span>
                  </Link>
                </li>
                <li>
                  <Link href="/book-table" className="hover:text-pink-300 transition">
                    Book a Table
                  </Link>
                </li>
                <li>
                  <Link href="/order" className="hover:text-pink-300 transition">
                    Order Online (Pickup)
                  </Link>
                </li>
                <li>
                  <Link href="#parlour" className="hover:text-pink-300 transition">
                    Parlour Gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-white/90">
                Contact & Visit
              </h4>
              <ul className="space-y-2.5 text-sm text-white/70">
                <li>123 Sweet Street, Colombo 03</li>
                <li>Open Daily: 11 AM – 11 PM</li>
                <li>+94 11 234 5678</li>
                <li>hello@scoopandjoy.com</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <div>© 2026 Scoop & Joy. All rights reserved. Prices in Sri Lankan Rupees (LKR).</div>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* STICKY MOBILE DUAL ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-3 bg-white/90 backdrop-blur-md border-t border-black/10 flex gap-2">
        <Link
          href="/book-table"
          className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 text-gray-800 py-3.5 rounded-xl font-bold text-sm border border-black/5"
        >
          <Calendar className="w-4 h-4 text-[hsl(var(--berry))]" />
          <span>Book Table</span>
        </Link>
        <Link
          href="/order"
          className="flex-1 flex items-center justify-center gap-1.5 bg-[hsl(var(--berry))] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-pink-500/30"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Order Now</span>
        </Link>
      </div>
    </div>
  );
}
