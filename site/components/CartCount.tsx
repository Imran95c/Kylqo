"use client";

import { useCart } from "@/lib/cart";

export default function CartCount() {
  const { count } = useCart();
  return (
    <span
      aria-label={`${count} article${count > 1 ? "s" : ""} dans le panier`}
      className="ml-2 inline-flex min-w-6 items-center justify-center rounded-full bg-orange-500 px-1.5 text-xs font-bold text-white"
    >
      {count}
    </span>
  );
}
