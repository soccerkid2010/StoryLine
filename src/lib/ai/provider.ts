import { z } from "zod";
import { demoAiDelayMs, isDemoMode } from "@/lib/demo/is-demo";

export async function generateStructured<T>({
  schema,
  demoResponse,
}: {
  messages: { role: string; content: string }[];
  schema: z.ZodType<T>;
  temperature?: number;
  demoResponse: T;
}): Promise<{ data: T; demo: boolean }> {
  if (isDemoMode() || (!process.env.OPENAI_API_KEY && !process.env.ANTHROPIC_API_KEY)) {
    await new Promise((r) => setTimeout(r, demoAiDelayMs()));
    return { data: schema.parse(demoResponse), demo: true };
  }
  throw new Error("Live AI not configured in this rebuild — use demo mode.");
}
