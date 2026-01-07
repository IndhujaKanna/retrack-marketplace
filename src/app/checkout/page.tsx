"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type CartItem = {
  id: number;
  title: string;
  price: number;
  mrp?: number;
  grade: string;
  location: string;
  image: string;
  qty: number;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5291";
const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";

// Load Razorpay SDK once
function loadRazorpayScript(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      return resolve(true);
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [addressId, setAddressId] = useState<string | null>(null);

  // Load cart and addressId
  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setItems(storedCart);

    const addrId = localStorage.getItem("shippingAddressId");
    if (!addrId) {
      alert("Please enter your delivery address before payment.");
      router.push("/address");
      return;
    }
    setAddressId(addrId);
  }, [router]);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  async function handlePay() {
    if (!RAZORPAY_KEY_ID) {
      alert("Razorpay Key ID missing. Set NEXT_PUBLIC_RAZORPAY_KEY_ID.");
      return;
    }
    if (!addressId) {
      alert("Delivery address is missing. Please fill it again.");
      router.push("/address");
      return;
    }
    if (items.length === 0 || total <= 0) {
      alert("Cart is empty.");
      return;
    }

    setLoading(true);

    const loaded = await loadRazorpayScript(
      "https://checkout.razorpay.com/v1/checkout.js"
    );
    if (!loaded) {
      alert("Failed to load Razorpay SDK. Check your network.");
      setLoading(false);
      return;
    }

    try {
      // Create Razorpay order in backend (amount in rupees)
      const res = await fetch(`${API_BASE}/api/payments/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });

      if (!res.ok) {
        console.error(await res.text());
        alert("Failed to create Razorpay order.");
        setLoading(false);
        return;
      }

      const data = await res.json(); // { orderId, amount }

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: data.amount * 100, // in paise
        currency: "INR",
        name: "ReTrack Market",
        description: "Renewed products payment",
        order_id: data.orderId,
        // For now demo data; later use actual user profile
        prefill: {
          name: "ReTrack Test User",
          email: "test@example.com",
          contact: "9999999999",
        },
        notes: {
          // Link payment to saved address in your DB
          shipping_address_id: addressId,
        },
        theme: {
          color: "#2563EB",
        },
        handler: function (response: any) {
          // Payment success; you can also verify signature server-side
          console.log("Payment success:", response);
          if (typeof window !== "undefined") {
            localStorage.removeItem("cart");
          }
          router.push("/checkout/success");
        },
        modal: {
          ondismiss: function () {
            // Treat closing the popup as failure / cancelled
            router.push("/checkout/failure");
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment error", err);
      alert("Something went wrong while starting payment.");
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12 text-white">
      <h1 className="text-3xl font-bold mb-2">Checkout & Payment</h1>
      <p className="text-sm text-gray-400 mb-6">
        Review your items and pay securely with Razorpay (Test Mode).
      </p>

      {items.length === 0 ? (
        <div className="bg-slate-900 rounded-lg p-8 text-center">
          <p className="text-gray-400 mb-3">
            Your cart is empty. Add products before paying.
          </p>
          <button
            onClick={() => router.push("/shop")}
            className="bg-blue-600 px-6 py-3 rounded-lg font-semibold"
          >
            Back to Shop
          </button>
        </div>
      ) : (
        <section className="bg-slate-900 rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-semibold">Order Summary</h2>

          <ul className="space-y-2 text-sm text-gray-200">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex justify-between border-b border-slate-800 pb-1"
              >
                <span>
                  {item.title}{" "}
                  <span className="text-xs text-gray-400">
                    × {item.qty}
                  </span>
                </span>
                <span>₹{(item.price * item.qty).toLocaleString()}</span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center pt-3 border-t border-slate-800">
            <span className="font-semibold text-lg">Total</span>
            <span className="font-semibold text-lg">
              ₹{total.toLocaleString()}
            </span>
          </div>

          <div className="text-xs text-green-300 mt-2">
            Paying for renewed products helps reduce e‑waste and supports
            circular commerce.
          </div>

          <button
            onClick={handlePay}
            disabled={loading}
            className="mt-4 w-full bg-blue-600 py-3 rounded-lg font-semibold disabled:opacity-60"
          >
            {loading ? "Starting Razorpay..." : "Pay securely with Razorpay"}
          </button>
        </section>
      )}
    </main>
  );
}
