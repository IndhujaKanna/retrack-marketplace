// app/page.tsx
import Hero from "./components/Hero";
// import { PRODUCTS } from "./data/mockProducts";
import ProductCard from "./components/ProductCard";

export default function Home() {
  // const featured = PRODUCTS.slice(0, 3);
  return (
    <>
      <Hero />
      {/* <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-4">Featured Picks</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section> */}

      <section className="bg-gray-100 dark:bg-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-xl font-semibold">Why shop thrift?</h3>
          <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Save money, reduce waste, and support a circular economy — every purchase keeps usable goods in circulation.
          </p>
        </div>
      </section>
    </>
  );
}
