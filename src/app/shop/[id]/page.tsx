"use client";
//src/app/shop/[id]/page.tsx
import { use, useEffect, useState } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5291";

/* =======================
   TYPES (MATCH BACKEND)
======================= */
type ProductImage = {
  id: number;
  url: string;
};

type Product = {
  id: number;
  title: string;
  summary: string;
  description?: string;
  price: number;
  mrp?: number;
  grade: string;
  location: string;
  image?: string | null;
  images?: ProductImage[];
};

/* =======================
   PAGE
======================= */
export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch(`${API_URL}/api/products/${id}`, {
          cache: "no-store",
        });

        if (!res.ok) {
          setProduct(null);
          return;
        }

        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Failed to load product", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading product...
      </div>
    );
  }

  if (!product) return notFound();

  return <ProductDetail product={product} />;
}

/* =======================
   PRODUCT DETAIL
======================= */
function ProductDetail({ product }: { product: Product }) {
  // 🔒 NORMALIZE IMAGES (CRITICAL FIX)
  const images: string[] = (() => {
    if (product.images && product.images.length > 0) {
      return product.images
        .map((img) =>
          img.url.startsWith("http")
            ? img.url
            : `${API_URL}${img.url}`
        )
        .filter(Boolean);

    }

    if (product.image) {
      return [product.image];
    }

    return ["/placeholder.jpg"];
  })();

  const [index, setIndex] = useState(0);

  // 🔒 PREVENT OUT-OF-BOUNDS INDEX
  useEffect(() => {
    if (index >= images.length) {
      setIndex(0);
    }
  }, [images.length, index]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ ...product, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* IMAGE */}
        <div className="bg-slate-900 rounded-lg p-4">
          <div className="relative h-[420px]">
            <Image
              src={images[index] ?? "/placeholder.jpg"}
              alt={product.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain"
            />
          </div>

          <div className="flex justify-between items-center mt-3">
            <button
              onClick={() =>
                setIndex((i) => (i - 1 + images.length) % images.length)
              }
            >
              ◀
            </button>
            <span>
              {index + 1} / {images.length}
            </span>
            <button
              onClick={() => setIndex((i) => (i + 1) % images.length)}
            >
              ▶
            </button>
          </div>
        </div>

        {/* DETAILS */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-gray-300">{product.summary}</p>

          <div className="text-2xl text-green-400">
            ₹{product.price.toLocaleString()}
            {product.mrp && (
              <span className="ml-3 text-sm line-through text-gray-500">
                ₹{product.mrp.toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <span className="px-3 py-1 bg-blue-800 rounded text-xs">
              Grade: {product.grade}
            </span>
            <span className="px-3 py-1 bg-gray-700 rounded text-xs">
              {product.location}
            </span>
          </div>
          {/* 🔽 NEW: summary + description block */}
          <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-gray-200">
            <p className="font-semibold mb-1">Item overview</p>
            <p className="text-gray-300">
              {product.summary}
            </p>
            {product.description && (
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                {product.description}
              </p>
            )}
          </div>
          <div className="text-green-300 text-sm">
            Impact: With every purchase, you help prevent 7–10 plastic
            bags from entering nature.
          </div>

          <button
            onClick={addToCart}
            className="bg-blue-600 px-6 py-3 rounded-lg font-semibold"
          >
            Add to Cart
          </button>
          {/* 🔽 Grading system explanation */}
          <div className="mt-5 rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-3 text-xs text-gray-300">
            <p className="mb-2 flex items-center gap-2 font-semibold text-gray-100">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-[10px]">
                i
              </span>
              Grading guidelines
            </p>

            <ul className="space-y-1">
              <li className="flex gap-2">
                <span className="mt-[1px] inline-flex items-center rounded-full bg-emerald-700/80 px-2 py-[2px] text-[10px] font-semibold text-emerald-50">
                  Grade A
                </span>
                <span>Like new / open box, usually priced around 40–70% of MRP.</span>
              </li>

              <li className="flex gap-2">
                <span className="mt-[1px] inline-flex items-center rounded-full bg-sky-700/80 px-2 py-[2px] text-[10px] font-semibold text-sky-50">
                  Grade B
                </span>
                <span>Minor scratches or cosmetic damage, usually around 20–50% of MRP.</span>
              </li>

              <li className="flex gap-2">
                <span className="mt-[1px] inline-flex items-center rounded-full bg-amber-700/80 px-2 py-[2px] text-[10px] font-semibold text-amber-50">
                  Grade C
                </span>
                <span>
                  Damaged but repairable,usually around 10–20% of MRP.
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </main>
  );
}
