"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import Link from "next/link";

export function CartButton() {
  const { itemCount } = useCart();

  return (
    <Link
      href="/order"
      className="relative flex items-center gap-2 bg-[hsl(var(--berry))] text-white px-4 py-2.5 rounded-full text-sm font-semibold hover:bg-[hsl(var(--raspberry))] transition shadow-lg shadow-[hsl(var(--berry))]/25"
    >
      <ShoppingBag className="w-4 h-4" />
      <span className="hidden sm:inline">Order</span>
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 w-5 h-5 bg-white text-[hsl(var(--berry))] text-xs font-bold rounded-full flex items-center justify-center shadow">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
