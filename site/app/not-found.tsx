import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-black">Page introuvable</h1>
      <p className="mt-2 text-stone-600">
        Cette sneaker n&apos;existe pas (même dans notre catalogue inventé).
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-700"
      >
        Retour au catalogue
      </Link>
    </div>
  );
}
