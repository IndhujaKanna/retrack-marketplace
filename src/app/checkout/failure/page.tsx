// src/app/checkout/failure/page.tsx
"use client";

import { useRouter } from "next/navigation";

export default function PaymentFailurePage() {
  const router = useRouter();

  return (
    <main className="max-w-3xl mx-auto px-6 py-12 text-white text-center">
      <h1 className="text-3xl font-bold mb-4 text-red-400">
        Payment Failed
      </h1>

      <p className="text-gray-300 mb-4">
        The payment could not be completed. No amount was charged.
      </p>

      <p className="text-gray-400 mb-8">
        You can retry the payment or review your items in the cart.
      </p>

      <button
        onClick={() => router.push("/cart")}
        className="inline-block bg-blue-600 px-6 py-3 rounded-lg font-semibold"
      >
        Back to Cart
      </button>
    </main>
  );
}
