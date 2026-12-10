import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demo/is-demo";

export async function POST() {
  if (isDemoMode() || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: "Stripe not configured. Toggle Pro in Account (demo)." },
      { status: 503 },
    );
  }
  return NextResponse.json({ error: "Configure STRIPE_PRICE_PRO" }, { status: 503 });
}
