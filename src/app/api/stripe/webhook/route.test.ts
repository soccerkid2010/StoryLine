import { beforeEach, describe, expect, it, vi } from "vitest";

const constructEvent = vi.fn();

vi.mock("stripe", () => ({
  default: class StripeMock {
    webhooks = { constructEvent };
    constructor(_key: string) {}
  },
}));

describe("POST /api/stripe/webhook", () => {
  beforeEach(() => {
    vi.resetModules();
    constructEvent.mockReset();
    delete process.env.STRIPE_WEBHOOK_SECRET;
    delete process.env.STRIPE_SECRET_KEY;
  });

  it("returns 503 when webhook is not configured", async () => {
    const { POST } = await import("./route");
    const res = await POST(new Request("http://localhost/api/stripe/webhook", { method: "POST" }));
    expect(res.status).toBe(503);
  });

  it("rejects requests without a Stripe signature", async () => {
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
    process.env.STRIPE_SECRET_KEY = "sk_test";
    const { POST } = await import("./route");
    const res = await POST(
      new Request("http://localhost/api/stripe/webhook", {
        method: "POST",
        body: "{}",
      }),
    );
    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({ error: "Missing signature" });
  });

  it("rejects invalid signatures", async () => {
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
    process.env.STRIPE_SECRET_KEY = "sk_test";
    constructEvent.mockImplementation(() => {
      throw new Error("bad sig");
    });
    const { POST } = await import("./route");
    const res = await POST(
      new Request("http://localhost/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": "t=1,v1=bad" },
        body: "{}",
      }),
    );
    expect(res.status).toBe(400);
    expect(constructEvent).toHaveBeenCalled();
  });

  it("acknowledges verified events", async () => {
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
    process.env.STRIPE_SECRET_KEY = "sk_test";
    constructEvent.mockReturnValue({ id: "evt_1", type: "checkout.session.completed" });
    const { POST } = await import("./route");
    const res = await POST(
      new Request("http://localhost/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": "t=1,v1=good" },
        body: "{\"ok\":true}",
      }),
    );
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({ received: true });
  });
});
