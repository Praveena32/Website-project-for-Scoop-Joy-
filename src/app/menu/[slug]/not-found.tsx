import Link from "next/link";

export default function FlavorNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--cream))] px-4">
      <div className="text-center">
        <div className="text-6xl mb-6">🍦</div>
        <h1 className="text-3xl font-bold mb-3">Flavor not found</h1>
        <p className="text-gray-600 mb-8">
          This scoop seems to have melted away.
        </p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 bg-[hsl(var(--berry))] text-white px-6 py-3 rounded-full font-semibold"
        >
          Back to Menu
        </Link>
      </div>
    </div>
  );
}
