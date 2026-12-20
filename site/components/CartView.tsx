"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/data/products";
import { MAX_QUANTITY, removeFromCart, setQuantity, useCart } from "@/lib/cart";

export default function CartView() {
  const { items, count, total } = useCart();
  const [checkoutMessage, setCheckoutMessage] = useState(false);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
        <p className="text-stone-600">Votre panier est vide.</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-700"
        >
          Voir le catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <ul className="flex flex-col gap-3">
        {items.map(({ slug, quantity, product }) => (
          <li
            key={slug}
            className="flex gap-3 rounded-2xl border border-stone-200 bg-white p-3"
          >
            <Link
              href={`/produits/${slug}`}
              className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:size-24"
            >
              <Image
                src={product.image}
                alt={`Sneaker ${product.name}`}
                fill
                sizes="96px"
                className="object-cover"
              />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/produits/${slug}`}
                  className="font-semibold hover:underline"
                >
                  {product.name}
                </Link>
                <span className="shrink-0 font-semibold">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
              <p className="text-xs text-stone-500">
                {formatPrice(product.price)} l&apos;unité
              </p>
              <div className="mt-auto flex items-center justify-between gap-2">
                <div
                  className="flex items-center rounded-full border border-stone-300"
                  role="group"
                  aria-label={`Quantité de ${product.name}`}
                >
                  <button
                    type="button"
                    onClick={() => setQuantity(slug, quantity - 1)}
                    aria-label={`Retirer une paire de ${product.name}`}
                    className="size-9 rounded-full text-lg hover:bg-stone-100"
                  >
                    −
                  </button>
                  <span className="w-8 text-center tabular-nums" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(slug, quantity + 1)}
                    disabled={quantity >= MAX_QUANTITY}
                    aria-label={`Ajouter une paire de ${product.name}`}
                    className="size-9 rounded-full text-lg hover:bg-stone-100 disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(slug)}
                  className="text-sm text-red-600 underline-offset-2 hover:underline"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-4 lg:sticky lg:top-20">
        <div className="flex justify-between text-sm text-stone-600">
          <span>Articles</span>
          <span>{count}</span>
        </div>
        <div className="mt-2 flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        <button
          type="button"
          onClick={() => setCheckoutMessage(true)}
          className="mt-4 w-full rounded-full bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600 active:scale-95"
        >
          Commander
        </button>
        <p role="status" className="mt-3 text-center text-sm font-medium text-red-700">
          {checkoutMessage
            ? "Paiement indisponible : ceci est un projet pédagogique."
            : ""}
        </p>
      </aside>
    </div>
  );
}
