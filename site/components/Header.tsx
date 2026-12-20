import Link from "next/link";
import CartCount from "./CartCount";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-black tracking-tight">
          KYLQO
        </Link>
        <Link
          href="/panier"
          className="inline-flex items-center rounded-full border border-stone-300 px-3 py-1.5 text-sm font-medium hover:bg-stone-100"
        >
          Panier
          <CartCount />
        </Link>
      </div>
    </header>
  );
}
