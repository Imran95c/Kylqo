import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import { formatPrice, getProduct, products } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/produits/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? { title: product.name, description: product.description }
    : {};
}

export default async function ProductPage({
  params,
}: PageProps<"/produits/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <Link
        href="/"
        className="mb-4 inline-block text-sm text-stone-600 hover:underline"
      >
        ← Retour au catalogue
      </Link>
      <article className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
          <Image
            src={product.image}
            alt={`Sneaker ${product.name}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            preload
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
          <p className="text-stone-700">{product.description}</p>
          <AddToCartButton
            slug={product.slug}
            name={product.name}
            className="w-full py-3 text-base md:w-auto md:self-start md:px-8"
          />
          <p className="text-xs text-stone-500">
            Modèle inventé pour un projet pédagogique : aucune vente réelle.
          </p>
        </div>
      </article>
    </>
  );
}
