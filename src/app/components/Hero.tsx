// app/components/Hero.tsx
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Text content */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">
              Give returns a second life, not the landfill.
            </h1>
            <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl">
              Discover refurbished electronics, pre-loved apparel and quality 
              furniture — each item inspected by our team.
            </p>
            <div className="mt-6 flex gap-3">
              <Link 
                href="/shop" 
                className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Shop Now
              </Link>
              <Link 
                href="/about" 
                className="px-5 py-3 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Single hero image (mobile fallback) */}
          <div className="hidden md:flex justify-center">
            <Image 
              src="/images/hero/hero-image-1.png" 
              alt="Refurbished electronics" 
              width={600} 
              height={400} 
              unoptimized
              className="rounded-lg object-cover shadow-2xl"
            />
          </div>
        </div>

        {/* ✅ 4-image grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
            <Image 
              src="/images/hero/hero-image-4.png"  // file:243
              alt="Sustainable" 
              width={300} 
              height={200}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300 flex items-end p-3">
              <span className="text-white font-semibold text-sm bg-green-500/90 px-2 py-1 rounded backdrop-blur-sm">
                Sustainable
              </span>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
            <Image 
              src="/images/hero/hero-image-3.png"  // file:244
              alt="Refurbished" 
              width={300} 
              height={200}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300 flex items-end p-3">
              <span className="text-white font-semibold text-sm bg-green-500/90 px-2 py-1 rounded backdrop-blur-sm">
                Refurbished
              </span>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
            <Image 
              src="/images/hero/hero-image-2.png" 
              alt="Returns" 
              width={300} 
              height={200}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300 flex items-end p-3">
              <span className="text-white font-semibold text-sm bg-green-500/90 px-2 py-1 rounded backdrop-blur-sm">
                Returns
              </span>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
            <Image 
              src="/images/hero/hero-image-1.png" 
              alt="Secondhand" 
              width={300} 
              height={200}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300 flex items-end p-3">
              <span className="text-white font-semibold text-sm bg-green-500/90 px-2 py-1 rounded backdrop-blur-sm">
                Secondhand
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
