"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

type Props = {
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
    slug?: string;
  };
};

export function AddToCartButton({ item }: Props) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => addItem(item)}
      className="flex-1 bg-[hsl(var(--berry))] text-white py-4 px-8 rounded-full font-semibold text-lg hover:bg-[hsl(var(--raspberry))] transition shadow-lg shadow-[hsl(var(--berry))]/30 flex items-center justify-center gap-2"
    >
      <ShoppingBag className="w-5 h-5" />
      Add to Order
    </button>
  );
}
