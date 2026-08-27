"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Flavor } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

type Props = {
  flavor: Flavor & { slug?: string };
  index: number;
};

export function FlavorCard({ flavor, index }: Props) {
  const { addItem } = useCart();
  const href = flavor.slug ? `/menu/${flavor.slug}` : "#";

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: flavor.id,
      name: flavor.name,
      price: flavor.price,
      image: flavor.image,
      slug: flavor.slug,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-black/5 hover:shadow-xl transition-all duration-300"
    >
      <Link href={href} className="block">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={flavor.image}
            alt={flavor.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {flavor.tag && (
            <div className="absolute top-3 left-3">
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm backdrop-blur-md ${
                  flavor.tag === "Popular"
                    ? "bg-amber-400 text-amber-950"
                    : flavor.tag === "New"
                    ? "bg-emerald-400 text-emerald-950"
                    : flavor.tag === "Seasonal"
                    ? "bg-rose-500 text-white"
                    : "bg-white/90 text-gray-800"
                }`}
              >
                {flavor.tag === "Popular" && "⭐ "}
                {flavor.tag === "New" && "✨ "}
                {flavor.tag === "Seasonal" && "🍁 "}
                {flavor.tag}
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-5">
        <Link href={href}>
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-lg leading-tight group-hover:text-[hsl(var(--berry))] transition">
              {flavor.name}
            </h3>
            <span className="font-bold text-[hsl(var(--berry))] text-base whitespace-nowrap bg-pink-50 px-2.5 py-0.5 rounded-full">
              {formatPrice(flavor.price)}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">
            {flavor.description}
          </p>
        </Link>

        <button
          onClick={handleAdd}
          className="mt-4 w-full py-2.5 rounded-full bg-pink-50/80 text-[hsl(var(--berry))] hover:bg-[hsl(var(--berry))] hover:text-white font-bold text-sm transition flex items-center justify-center gap-2 shadow-2xs hover:shadow-md hover:shadow-pink-500/20"
        >
          <Plus className="w-4 h-4" />
          Add to Order
        </button>
      </div>
    </motion.div>
  );
}
