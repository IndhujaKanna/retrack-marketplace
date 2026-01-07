// app/about/page.tsx
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About — ReTrack",
  description: "ReTrack: circular marketplace for refurbished and pre-loved goods. Our mission, sustainability pillars and community impact.",
};

function Pillar({
  title,
  children,
  icon,
}: {
  title: string;
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex gap-4 items-start">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white shadow">
        {icon}
      </div>
      <div>
        <h4 className="text-lg font-semibold">{title}</h4>
        <p className="mt-1 text-sm text-slate-300 leading-relaxed max-w-xl">{children}</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20 flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-6/12">
            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
              ReTrack — Give products a second life
            </h1>
            <p className="mt-4 text-lg text-slate-300 max-w-2xl">
              Affordable, inspected and refurbished goods. We extend product lifecycles, reduce landfill
              waste and empower local communities through repair & refurbishing work.
            </p>

            <div className="mt-6 flex gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-5 py-3 rounded-full shadow"
              >
                Shop Now
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </Link>

              <Link
                href="/about#learn-more"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-700 text-slate-200 hover:bg-slate-800/60"
              >
                Learn more
              </Link>
            </div>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <li className="text-slate-300">Inspected & Graded</li>
              <li className="text-slate-300">Eco-friendly Packaging</li>
              <li className="text-slate-300">6-month Limited Warranty</li>
            </ul>
          </div>

          {/* Poster image */}
          <div className="w-full lg:w-6/12 rounded-2xl overflow-hidden shadow-lg border border-slate-800">
            <Image
              src="/retrack-hero.png"
              alt="ReTrack hero poster — refurbished electronics, apparel and furniture"
              width={1400}
              height={800}
              priority
              unoptimized
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* MISSION & PILLARS */}
      <section id="learn-more" className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              ReTrack exists to reduce waste, make high-quality used products widely affordable and create
              meaningful livelihoods through refurbishment, repair and reuse. We believe small actions at scale
              can transform supply chains and restore value to the circular economy.
            </p>

            <blockquote className="mt-6 border-l-2 border-emerald-500 pl-4 text-slate-200 italic">
              “Every ReTracked product is a step away from landfill and a step toward a greener future.”
            </blockquote>
          </div>

          <div className="space-y-4">
            <Pillar
              title="Planet — Reduce & Reuse"
              icon={
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M8 12h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"></path>
                </svg>
              }
            >
              We inspect and refurbish goods to keep them in circulation. Reuse reduces raw-material extraction
              and energy consumption compared to producing new items.
            </Pillar>

            <Pillar
              title="People — Skills & Livelihoods"
              icon={
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M4 20v-1a6 6 0 0112 0v1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              }
            >
              Our partners — repair technicians and small refurbishing workshops — gain stable work and fair pay.
              We invest in upskilling and safe working practices.
            </Pillar>

            <Pillar
              title="Community — Closing the Loop"
              icon={
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M20 12a8 8 0 11-8-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M4 12v6h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              }
            >
              Donations, take-back programs and partnerships help close product lifecycles responsibly and
              create community impact beyond transactions.
            </Pillar>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold">How ReTrack Works</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl text-center">
            <div className="text-emerald-400 font-bold text-lg">01</div>
            <h4 className="mt-3 font-semibold">Receive & Inspect</h4>
            <p className="mt-2 text-sm text-slate-300">Each item is checked, tested and graded by our technicians.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl text-center">
            <div className="text-emerald-400 font-bold text-lg">02</div>
            <h4 className="mt-3 font-semibold">Refurbish</h4>
            <p className="mt-2 text-sm text-slate-300">Cleaning, repair and replacement parts are applied as needed.</p>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl text-center">
            <div className="text-emerald-400 font-bold text-lg">03</div>
            <h4 className="mt-3 font-semibold">List & Deliver</h4>
            <p className="mt-2 text-sm text-slate-300">Products are listed with grade, photos and warranty — then shipped securely.</p>
          </div>
        </div>
      </section>

      {/* CTA / Footer-ish */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-xl font-semibold">Ready to shop sustainably?</h4>
            <p className="text-slate-300 mt-2">Explore our curated collection of refurbished and pre-loved goods.</p>
          </div>
          <div className="flex gap-4">
            <Link href="/shop" className="bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2 rounded-lg font-semibold">
              Visit Shop
            </Link>
            <Link href="/contact" className="px-4 py-2 rounded-lg border border-slate-700 text-slate-200">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
