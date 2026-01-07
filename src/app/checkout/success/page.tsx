export default function PaymentSuccessPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 text-white">
      <section className="bg-slate-900 rounded-xl px-8 py-10 text-center shadow-lg">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600/20">
          <span className="text-2xl">✅</span>
        </div>

        <h1 className="text-3xl font-bold mb-3">Order confirmed</h1>

        <p className="text-gray-300 mb-2">
          Your payment was successful and your order has been placed.
        </p>
        <p className="text-gray-400 mb-6">
          We’ll ship your items to the delivery address you provided at checkout
          and share updates as your package moves through the ReTrack network.
        </p>

        <a
          href="/shop"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-lg font-semibold text-sm transition-colors"
        >
          Continue shopping
          <span className="text-base">↻</span>
        </a>
      </section>
    </main>
  );
}
