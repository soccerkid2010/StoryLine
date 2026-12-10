import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/demo/is-demo";

export async function POST() {
  if (isDemoMode() || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Stripe portal unavailable in demo." }, { status: 503 });
  }
  return NextResponse.json({ error: "customerId required" }, { status: 400 });
}
