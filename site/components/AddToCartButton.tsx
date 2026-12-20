"use client";

import { useEffect, useState } from "react";
import { addToCart } from "@/lib/cart";

type Props = {
  slug: string;
  name: string;
  className?: string;
};

export default function AddToCartButton({ slug, name, className = "" }: Props) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      onClick={() => {
        addToCart(slug);
        setAdded(true);
      }}
      aria-label={`Ajouter ${name} au panier`}
      className={`rounded-full px-4 py-2.5 text-sm font-semibold transition active:scale-95 ${
        added
          ? "bg-green-600 text-white"
          : "bg-stone-900 text-white hover:bg-stone-700"
      } ${className}`}
    >
      {added ? "Ajouté ✓" : "Ajouter au panier"}
    </button>
  );
}
