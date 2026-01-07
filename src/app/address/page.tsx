"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Address = {
  name: string;
  phone: string;
  altPhone?: string;
  line1: string;
  line2?: string;
  landmark?: string;
  pincode: string;
  city: string;
  state: string;
  country: string;
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5291";

export default function AddressPage() {
  const router = useRouter();
  const [address, setAddress] = useState<Address>({
    name: "",
    phone: "",
    altPhone: "",
    line1: "",
    line2: "",
    landmark: "",
    pincode: "",
    city: "",
    state: "",
    country: "",
  });
  const [saving, setSaving] = useState(false);

  const handleChange =
    (field: keyof Address) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setAddress((prev) => ({ ...prev, [field]: e.target.value }));
    };

  // Auto-fill city/state/country when pincode is 6 digits
  useEffect(() => {
    const pin = address.pincode.trim();
    if (pin.length !== 6) return;

    const fetchLocation = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/location/pincode/${pin}`);
        if (!res.ok) return;
        const data = await res.json();
        setAddress((prev) => ({
          ...prev,
          city: data.city,
          state: data.state,
          country: data.country,
        }));
      } catch (err) {
        console.error("Pincode lookup failed", err);
      }
    };

    fetchLocation();
  }, [address.pincode]);

  function isValid() {
    return (
      address.name.trim() &&
      address.phone.trim().length >= 10 &&
      address.line1.trim() &&
      address.pincode.trim().length === 6 &&
      address.city.trim() &&
      address.state.trim() &&
      address.country.trim()
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid()) {
      alert(
        "Please fill all required fields: name, phone, address, pincode, city, state, country."
      );
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/api/address`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(address),
      });

      if (!res.ok) {
        console.error(await res.text());
        alert("Failed to save address.");
        return;
      }

      const data = await res.json(); // { addressId }
      if (typeof window !== "undefined") {
        localStorage.setItem("shippingAddressId", String(data.addressId));
      }

      router.push("/checkout");
    } catch (err) {
      console.error(err);
      alert("Something went wrong while saving address.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-12 text-white">
      <h1 className="text-3xl font-bold mb-2">Delivery Details</h1>
      <p className="text-sm text-gray-400 mb-6">
        Enter your shipping address before proceeding to payment.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 rounded-lg p-6 space-y-3 text-sm"
      >
        <input
          className="w-full rounded bg-slate-800 px-3 py-2 outline-none"
          placeholder="Full name *"
          value={address.name}
          onChange={handleChange("name")}
        />
        <input
          className="w-full rounded bg-slate-800 px-3 py-2 outline-none"
          placeholder="Phone number *"
          value={address.phone}
          onChange={handleChange("phone")}
        />
        <input
          className="w-full rounded bg-slate-800 px-3 py-2 outline-none"
          placeholder="Alternate phone (optional)"
          value={address.altPhone}
          onChange={handleChange("altPhone")}
        />

        <textarea
          className="w-full rounded bg-slate-800 px-3 py-2 outline-none"
          placeholder="House / Flat / Street *"
          rows={2}
          value={address.line1}
          onChange={handleChange("line1")}
        />
        <input
          className="w-full rounded bg-slate-800 px-3 py-2 outline-none"
          placeholder="Area / Locality (optional)"
          value={address.line2}
          onChange={handleChange("line2")}
        />
        <input
          className="w-full rounded bg-slate-800 px-3 py-2 outline-none"
          placeholder="Landmark (optional)"
          value={address.landmark}
          onChange={handleChange("landmark")}
        />

        <div className="grid grid-cols-3 gap-3">
          <input
            className="col-span-1 rounded bg-slate-800 px-3 py-2 outline-none"
            placeholder="Pincode *"
            maxLength={6}
            value={address.pincode}
            onChange={handleChange("pincode")}
          />
          <input
            className="col-span-2 rounded bg-slate-800 px-3 py-2 outline-none"
            placeholder="City *"
            value={address.city}
            onChange={handleChange("city")}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            className="rounded bg-slate-800 px-3 py-2 outline-none"
            placeholder="State *"
            value={address.state}
            onChange={handleChange("state")}
          />
          <input
            className="rounded bg-slate-800 px-3 py-2 outline-none"
            placeholder="Country *"
            value={address.country}
            onChange={handleChange("country")}
          />
        </div>

        <p className="text-xs text-gray-500">
          Fields marked with * are required. Enter pincode to auto‑fill city,
          state and country.
        </p>

        <button
          type="submit"
          disabled={saving}
          className="mt-4 w-full bg-blue-600 py-3 rounded-lg font-semibold disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save & Continue to Payment"}
        </button>
      </form>
    </main>
  );
}
