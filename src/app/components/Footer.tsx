// app/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-semibold">ReTrack Market</h3>
          <p className="text-sm text-gray-500">Affordable, sustainable shopping. Giving returned items a second life.</p>
        </div>
        <div>
          <h4 className="font-semibold">Explore</h4>
          <ul className="mt-2 text-sm text-gray-500 space-y-1">
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Impact</h4>
          <p className="text-sm text-gray-500 mt-2">Each purchase helps keep reusable goods out of landfills — thank you.</p>
        </div>
      </div>
      <div className="border-t border-gray-100 dark:border-gray-800 py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ReTrack Market — Built for sustainability
      </div>
    </footer>
  );
}
