// src/app/shop/page.tsx
import Link from "next/link";
import Image from "next/image";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5291";

/* 🔒 IMAGE RESOLVER (OPTION B) */
function resolveImageUrl(url?: string) {
  if (!url || url.trim() === "") return "/placeholder.jpg";

  // already full URL
  if (url.startsWith("http")) return url;

  // backend returns "/images/products/8.jpg"
  if (url.startsWith("/images/")) {
    return `${API_BASE}${url}`;
  }

  // backend returns "8.jpg"
  return `${API_BASE}/images/products/${url}`;
}

export default async function ShopPage() {
  const res = await fetch(`${API_BASE}/api/products`, {
    cache: "no-store",
  });

  const products = await res.json();

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      {products.map((p: any) => {
        const src =
          p.images && p.images.length > 0
            ? resolveImageUrl(p.images[0].url)
            : "/placeholder.jpg";

        return (
          <Link key={p.id} href={`/shop/${p.id}`}>
            <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-[1.02] transition">
              <div className="relative h-56">
                <Image
                  src={src}
                  alt={p.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="p-4 text-white">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-400">{p.location}</p>

                <div className="flex justify-between mt-2">
                  <span className="text-green-400">
                    ₹{p.price}
                  </span>
                  <span className="text-xs bg-blue-600 px-2 py-1 rounded">
                    Grade {p.grade}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
