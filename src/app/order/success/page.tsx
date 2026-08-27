import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { ClearCartOnSuccess } from "@/components/ClearCartOnSuccess";

type Props = {
  searchParams: Promise<{ session_id?: string; customer?: string }>;
};

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { session_id, customer } = await searchParams;

  let customerName = customer || "there";

  if (
    session_id &&
    !session_id.startsWith("demo_") &&
    process.env.STRIPE_SECRET_KEY &&
    !process.env.STRIPE_SECRET_KEY.includes("placeholder")
  ) {
    try {
      const session = await stripe.checkout.sessions.retrieve(session_id);
      customerName = session.metadata?.customerName || customerName;
    } catch {
      // ignore retrieval errors
    }
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] flex items-center justify-center px-4">
      <ClearCartOnSuccess />

      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-6">🍦</div>
        <h1 className="text-3xl font-extrabold mb-3">
          Thank you, {customerName}!
        </h1>
        <p className="text-gray-600 mb-2">Your payment was successful.</p>
        <p className="text-gray-600 mb-8">
          We’re preparing your scoops right now. You’ll receive a text when
          they’re ready for pickup.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/menu"
            className="bg-[hsl(var(--berry))] text-white px-6 py-3 rounded-full font-semibold hover:bg-[hsl(var(--raspberry))] transition"
          >
            Order More
          </Link>
          <Link
            href="/"
            className="border border-black/10 px-6 py-3 rounded-full font-semibold hover:bg-white transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
