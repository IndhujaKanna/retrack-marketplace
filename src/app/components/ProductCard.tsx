import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ product }: { product: any }) {
  const image =
    product.images?.[0]?.url ||
    product.image ||
    "/placeholder.jpg";

  return (
    <Link href={`/shop/${product.id}`} className="block group">
      <div className="bg-slate-900 rounded-xl overflow-hidden hover:shadow-xl">
        <div className="relative h-64 bg-black">
          <Image src={image} alt={product.title} fill className="object-cover" unoptimized />
        </div>

        <div className="p-4 text-white">
          <h3 className="font-bold">{product.title}</h3>
          <p className="text-sm text-gray-400">{product.summary}</p>

          <div className="mt-2 text-green-400 font-semibold">
            ₹{Number(product.price ?? 0).toLocaleString()}
          </div>
        </div>
      </div>
    </Link>
  );
}
