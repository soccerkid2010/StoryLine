import { describe, expect, it } from "vitest";
import { PERSONAS } from "@/lib/demo/personas";
import {
  brandMatchesResponseSchema,
  ideaSchema,
  pitchSchema,
  storySchema,
  voiceSchema,
} from "./story";

describe("story schemas", () => {
  it("validates demo creator story/voice", () => {
    expect(storySchema.safeParse(PERSONAS.creator.story).success).toBe(true);
    expect(voiceSchema.safeParse(PERSONAS.creator.voice).success).toBe(true);
  });

  it("validates demo ideas and brand matches", () => {
    const ideas = PERSONAS.creator.ideas.map((i) => ({
      title: i.title,
      hook: i.hook,
      outline: i.outline,
      caption: i.caption,
      hashtags: i.hashtags,
      format: i.format,
      whyItFits: i.whyItFits,
    }));
    expect(ideas.every((idea) => ideaSchema.safeParse(idea).success)).toBe(true);
    expect(
      brandMatchesResponseSchema.safeParse({ matches: PERSONAS.creator.brandMatches })
        .success,
    ).toBe(true);
  });

  it("validates a pitch draft shape", () => {
    const p = PERSONAS.creator.pitches[0];
    expect(
      pitchSchema.safeParse({
        subject: p.subject,
        body: p.body,
        followUp: p.followUp,
        personalizationNotes: p.personalizationNotes,
      }).success,
    ).toBe(true);
  });
});
