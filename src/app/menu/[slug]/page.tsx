import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { getFlavorBySlug, getRelatedFlavors } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { FlavorCard } from "@/components/FlavorCard";
import { AddToCartButton } from "@/components/AddToCartButton";
import { CartButton } from "@/components/CartButton";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const flavor = await getFlavorBySlug(slug);
  if (!flavor) return { title: "Flavor Not Found | Scoop & Joy" };
  return {
    title: `${flavor.name} | Scoop & Joy`,
    description: flavor.description,
  };
}

export default async function FlavorDetailPage({ params }: Props) {
  const { slug } = await params;
  const [flavor, related] = await Promise.all([
    getFlavorBySlug(slug),
    getRelatedFlavors(slug),
  ]);

  if (!flavor) notFound();

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))]">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/menu"
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[hsl(var(--berry))] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Menu
            </Link>
            <CartButton />
          </div>
        </div>
      </header>

      <section className="py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-xl">
              <Image
                src={flavor.image}
                alt={flavor.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {flavor.tag && (
                <div className="absolute top-5 left-5">
                  <span className="bg-white/90 backdrop-blur text-sm font-semibold px-4 py-1.5 rounded-full">
                    {flavor.tag}
                  </span>
                </div>
              )}
            </div>

            <div className="lg:pt-6">
              <h1 className="font-[family-name:var(--font-nunito)] text-4xl md:text-5xl font-extrabold tracking-tight">
                {flavor.name}
              </h1>
              <p className="mt-4 text-3xl font-bold text-[hsl(var(--berry))]">
                {formatPrice(flavor.price)}
              </p>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                {flavor.description}
              </p>

              {flavor.allergens && flavor.allergens.length > 0 && (
                <div className="mt-8 p-4 rounded-2xl bg-amber-50 border border-amber-100 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-900">Allergens</p>
                    <p className="text-sm text-amber-800 mt-1">
                      {flavor.allergens.join(", ")}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <AddToCartButton
                  item={{
                    id: flavor.id,
                    name: flavor.name,
                    price: flavor.price,
                    image: flavor.image,
                    slug: flavor.slug,
                  }}
                />
                <Link
                  href="/menu"
                  className="flex-1 sm:flex-none border border-black/10 py-4 px-8 rounded-full font-semibold text-center hover:bg-white transition"
                >
                  View Full Menu
                </Link>
              </div>

              <p className="mt-6 text-sm text-gray-500">
                Ready for pickup in ~15 minutes after ordering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 md:py-24 border-t border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-nunito)] text-3xl md:text-4xl font-extrabold mb-10">
              You might also like
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item, i) => (
                <FlavorCard key={item.id} flavor={item} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
