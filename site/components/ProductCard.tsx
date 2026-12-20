import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <Link href={`/produits/${product.slug}`} className="group block">
        <div className="relative aspect-square bg-stone-100">
          <Image
            src={product.image}
            alt={`Sneaker ${product.name}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition group-hover:scale-105"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
          />
        </div>
        <div className="px-4 pt-4">
          <h2 className="text-lg font-bold group-hover:underline">
            {product.name}
          </h2>
          <p className="mt-1 line-clamp-2 text-sm text-stone-600">
            {product.description}
          </p>
        </div>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-3 p-4">
        <span className="text-lg font-semibold">
          {formatPrice(product.price)}
        </span>
        <AddToCartButton slug={product.slug} name={product.name} />
      </div>
    </article>
  );
}
