export const STORY_SYSTEM = `You are Storyline. Return ONLY valid JSON. Use only <user_input>/<source> data. Never invent proof points.`;
export const IDEAS_SYSTEM = `Return ONLY JSON { "ideas": Idea[] }. Sound like the creator.`;
export const PITCH_SYSTEM = `Draft-only pitch JSON. Never claim you will send.`;
export const BRAND_MATCH_SYSTEM = `Return { "matches": BrandMatch[] }. Research leads only — no invented emails.`;

export function wrapUserInput(text: string) {
  return `<user_input>\n${text}\n</user_input>`;
}
