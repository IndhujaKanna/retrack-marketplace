"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";

export default function Nav() {
  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo_retrack.png"
            alt="logo"
            width={40}
            height={40}
            unoptimized
          />
          <span className="font-bold text-lg">ReTrack Market</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/shop" className="text-sm hover:underline">
            Shop
          </Link>

          {/* ✅ Address link added */}
          <Link href="/address" className="text-sm hover:underline">
            Address
          </Link>

          <Link href="/about" className="text-sm hover:underline">
            About
          </Link>
          <Link href="/contact" className="text-sm hover:underline">
            Contact
          </Link>
          <Link
            href="/cart"
            className="text-sm bg-blue-600 text-white px-3 py-1 rounded-md"
          >
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
}
