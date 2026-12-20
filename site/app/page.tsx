import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function CataloguePage() {
  return (
    <>
      <section className="mb-6">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Le catalogue
        </h1>
        <p className="mt-2 text-stone-600">
          {products.length} sneakers imaginées par Kylqo. Toutes inventées,
          toutes à adopter.
        </p>
      </section>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, i) => (
          <ProductCard key={product.slug} product={product} priority={i < 2} />
        ))}
      </div>
    </>
  );
}
