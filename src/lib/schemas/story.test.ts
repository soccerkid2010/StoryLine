import { describe, expect, it } from "vitest";
import { PERSONAS } from "@/lib/demo/personas";
import {
  brandMatchesResponseSchema,
  ideasResponseSchema,
  pitchSchema,
  storySchema,
  voiceSchema,
} from "./story";

describe("zod schemas", () => {
  it("validates maya story/voice", () => {
    expect(storySchema.safeParse(PERSONAS.maya.story).success).toBe(true);
    expect(voiceSchema.safeParse(PERSONAS.maya.voice).success).toBe(true);
  });

  it("validates ideas and matches", () => {
    const ideas = PERSONAS.maya.ideas.map((i) => ({
      title: i.title,
      hook: i.hook,
      outline: i.outline,
      caption: i.caption,
      hashtags: i.hashtags,
      format: i.format,
      whyItFits: i.whyItFits,
    }));
    expect(ideasResponseSchema.safeParse({ ideas }).success).toBe(true);
    expect(
      brandMatchesResponseSchema.safeParse({ matches: PERSONAS.maya.brandMatches })
        .success,
    ).toBe(true);
  });

  it("validates pitch", () => {
    const p = PERSONAS.maya.pitches[0];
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
