import { z } from "zod";

export const storySchema = z.object({
  oneLiner: z.string().max(120),
  shortBio: z.string().max(280),
  aboutMe: z.string().min(1).max(2000),
  origin: z.string(),
  values: z.array(z.string()).min(1).max(8),
  audience: z.object({
    who: z.string(),
    painPoints: z.array(z.string()),
    whyTheyFollow: z.string(),
  }),
  signatureContent: z.array(z.string()).min(1).max(8),
  proofPoints: z.array(
    z.object({ text: z.string(), sourceUrl: z.string().optional() }),
  ),
  brandFit: z.object({
    categories: z.array(z.string()),
    avoid: z.array(z.string()),
  }),
  confidence: z.enum(["low", "medium", "high"]),
  missingInfo: z.array(z.string()),
});

export const ideaSchema = z.object({
  title: z.string(),
  hook: z.string(),
  outline: z.array(z.string()).min(3).max(5),
  caption: z.string(),
  hashtags: z.array(z.string()).min(8).max(15),
  format: z.string(),
  whyItFits: z.string(),
});

export const ideasResponseSchema = z.object({
  ideas: z.array(ideaSchema).min(1).max(12),
});

export const brandMatchSchema = z.object({
  brand: z.string(),
  category: z.string(),
  whyMatch: z.string(),
  dealType: z.enum(["gifted", "paid", "affiliate", "ambassador"]),
  sizeFit: z.string(),
  contactHint: z.string(),
});

export const brandMatchesResponseSchema = z.object({
  matches: z.array(brandMatchSchema).min(1).max(12),
});

export const pitchSchema = z.object({
  subject: z.string().optional(),
  body: z.string(),
  followUp: z.string(),
  personalizationNotes: z.string(),
});

export const voiceSchema = z.object({
  toneWords: z.array(z.string()),
  sentenceLength: z.enum(["short", "medium", "long", "mixed"]),
  emojiUse: z.enum(["none", "light", "moderate", "heavy"]),
  phrases: z.array(z.string()),
  avoid: z.array(z.string()),
});
