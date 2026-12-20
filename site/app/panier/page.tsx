import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Panier" };

export default function CartPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-black tracking-tight">Votre panier</h1>
      <CartView />
    </>
  );
}
