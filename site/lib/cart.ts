"use client";

// Panier stocké dans le localStorage du navigateur (aucune base de données).
// On utilise useSyncExternalStore : côté serveur le panier est vide, puis React
// lit le localStorage juste après l'hydratation, sans erreur de mismatch.

import { useSyncExternalStore } from "react";
import { getProduct } from "@/data/products";

export type CartLine = { slug: string; quantity: number };

const STORAGE_KEY = "kylqo-cart";
const MAX_QUANTITY = 10;
const EMPTY: CartLine[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedCart: CartLine[] = EMPTY;

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return EMPTY;
    return data.filter(
      (l): l is CartLine =>
        typeof l?.slug === "string" &&
        Number.isInteger(l?.quantity) &&
        l.quantity > 0 &&
        getProduct(l.slug) !== undefined,
    );
  } catch {
    return EMPTY;
  }
}

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // localStorage indisponible (navigation privée stricte…)
  }
}

function getSnapshot(): CartLine[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedCart = parse(raw);
  }
  return cachedCart;
}

function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Synchronise aussi les autres onglets ouverts.
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(cart: CartLine[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Stockage plein ou bloqué : on garde au moins l'état en mémoire.
    cachedRaw = JSON.stringify(cart);
    cachedCart = cart;
  }
  listeners.forEach((l) => l());
}

export function addToCart(slug: string, quantity = 1) {
  const cart = getSnapshot();
  const existing = cart.find((l) => l.slug === slug);
  if (existing) {
    setQuantity(slug, existing.quantity + quantity);
  } else {
    write([...cart, { slug, quantity: Math.min(quantity, MAX_QUANTITY) }]);
  }
}

export function setQuantity(slug: string, quantity: number) {
  if (quantity <= 0) return removeFromCart(slug);
  const q = Math.min(Math.floor(quantity), MAX_QUANTITY);
  write(getSnapshot().map((l) => (l.slug === slug ? { ...l, quantity: q } : l)));
}

export function removeFromCart(slug: string) {
  write(getSnapshot().filter((l) => l.slug !== slug));
}

export { MAX_QUANTITY };

export function useCart() {
  const lines = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = lines.map((l) => ({ ...l, product: getProduct(l.slug)! }));
  const count = lines.reduce((sum, l) => sum + l.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  return { items, count, total };
}
