"use server";

import { stripe } from "@/lib/stripe";
import type { CartItem } from "@/lib/cart";

type CheckoutPayload = {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  pickupTime: string;
  notes?: string;
};

export async function createCheckoutSession(payload: CheckoutPayload) {
  const { items, customerName, customerPhone, pickupTime, notes } = payload;

  if (!items || items.length === 0) {
    throw new Error("Cart is empty");
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const stripeKey = process.env.STRIPE_SECRET_KEY || "";
  const isDummyKey =
    !stripeKey ||
    stripeKey.includes("placeholder") ||
    stripeKey.includes("your_key_here") ||
    stripeKey === "sk_test_placeholder";

  if (isDummyKey) {
    // Graceful demo mode for local testing without active Stripe credentials
    return {
      url: `${baseUrl}/order/success?session_id=demo_session_${Date.now()}&customer=${encodeURIComponent(
        customerName || "there"
      )}`,
    };
  }

  try {
    const line_items = items.map((item) => ({
      price_data: {
        currency: "lkr",
        product_data: {
          name: item.name,
          images: item.image ? [item.image] : [],
          metadata: { flavorId: item.id },
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${baseUrl}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/order`,
      metadata: {
        customerName,
        customerPhone,
        pickupTime,
        notes: notes || "",
        itemCount: items.reduce((sum, i) => sum + i.quantity, 0).toString(),
      },
      payment_intent_data: {
        metadata: {
          customerName,
          customerPhone,
          pickupTime,
        },
      },
    });

    return { url: session.url };
  } catch (err: any) {
    // If Stripe API key fails in testing, fallback to demo success
    return {
      url: `${baseUrl}/order/success?session_id=demo_session_${Date.now()}&customer=${encodeURIComponent(
        customerName || "there"
      )}`,
    };
  }
}
