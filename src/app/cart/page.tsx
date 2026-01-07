"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5291";

/* ---------------- TYPES ---------------- */
export type CartItem = {
  id: number;
  title: string;
  price: number;
  mrp?: number;
  grade: string;
  location: string;
  image: string;
  qty: number;
};

/* ---------------- IMAGE NORMALIZER (🔥 FIX) ---------------- */
function getSafeImage(image?: string) {
  if (!image || image.trim() === "") {
    return "/placeholder.png";
  }

  // already full URL (backend image)
  if (image.startsWith("http")) {
    return image;
  }

  // filename only → backend uploads folder
  return `${API_BASE}/uploads/products/${image}`;
}

/* ---------------- SAFE ADD TO CART ---------------- */
export function addToCart(item: Omit<CartItem, "qty">) {
  if (typeof window === "undefined") return;

  const cart: CartItem[] = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const safeImage = getSafeImage(item.image);

  const existing = cart.find(c => c.id === item.id);

  if (existing) {
    existing.qty += 1;
    existing.image = safeImage;
  } else {
    cart.push({
      ...item,
      image: safeImage,
      qty: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

/* ---------------- CART PAGE ---------------- */
export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const stored: CartItem[] = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    // 🔥 normalize images for old cart items
    const fixed = stored.map(item => ({
      ...item,
      image: getSafeImage(item.image),
    }));

    setItems(fixed);
    localStorage.setItem("cart", JSON.stringify(fixed));
  }, []);

  const updateCart = (updated: CartItem[]) => {
    setItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const increaseQty = (id: number) => {
    updateCart(
      items.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number) => {
    updateCart(
      items
        .map(item =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter(item => item.qty > 0)
    );
  };

  const removeItem = (id: number) => {
    updateCart(items.filter(item => item.id !== id));
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  /* ---------------- UI (UNCHANGED) ---------------- */
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 text-white">
      <h1 className="text-3xl font-bold mb-2">Your Cart</h1>
      <p className="text-sm text-gray-400 mb-8">
        Review your refurbished selections before checkout.
      </p>

      {items.length === 0 ? (
        <div className="bg-slate-900 rounded-lg p-10 text-center">
          <p className="text-gray-400 mb-4">Your cart is empty.</p>
          <Link
            href="/shop"
            className="inline-block bg-blue-600 px-6 py-3 rounded-lg font-semibold"
          >
            Browse Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {items.map(item => (
              <div
                key={`${item.id}`}
                className="flex gap-4 bg-slate-900 rounded-lg p-4"
              >
                <div className="relative w-28 h-28 bg-black rounded">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-contain"
                    sizes="112px"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>

                  <div className="flex gap-2 mt-1">
                    <span className="text-xs bg-blue-800 px-2 py-0.5 rounded">
                      Grade {item.grade}
                    </span>
                    <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">
                      {item.location}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-3 py-1 bg-gray-700 rounded"
                    >
                      −
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-3 py-1 bg-gray-700 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto bg-red-500 text-sm text-white rounded-lg py-2 px-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right font-semibold">
                  ₹{(item.price * item.qty).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-semibold">Order Summary</h2>

            <div className="flex justify-between text-gray-300">
              <span>Items</span>
              <span>{items.reduce((s, i) => s + i.qty, 0)}</span>
            </div>

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>

            <div className="text-sm text-green-300 pt-4 border-t border-gray-700">
              Impact 🌱
              <br />
              Choosing refurbished products reduces e-waste and prevents plastic
              pollution.
            </div>

            <div className="text-xs text-gray-400">
              ⚠️ No returns unless damaged during delivery.
            </div>

            <button
              className="w-full bg-blue-600 py-3 rounded-lg font-semibold mt-4"
              onClick={() => router.push("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
