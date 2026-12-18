export type UserType = "creator" | "athlete";
export type Platform = "tiktok" | "instagram" | "youtube" | "x";
export type Plan = "free" | "pro";
export type PitchStatus =
  | "draft"
  | "sent"
  | "replied"
  | "negotiating"
  | "deal"
  | "declined";
export type DealType = "gifted" | "paid" | "affiliate" | "ambassador";

export type StoryData = {
  oneLiner: string;
  shortBio: string;
  aboutMe: string;
  origin: string;
  values: string[];
  audience: { who: string; painPoints: string[]; whyTheyFollow: string };
  signatureContent: string[];
  proofPoints: { text: string; sourceUrl?: string }[];
  brandFit: { categories: string[]; avoid: string[] };
  confidence: "low" | "medium" | "high";
  missingInfo: string[];
};

export type VoiceProfile = {
  toneWords: string[];
  sentenceLength: "short" | "medium" | "long" | "mixed";
  emojiUse: "none" | "light" | "moderate" | "heavy";
  phrases: string[];
  avoid: string[];
};

export type Idea = {
  id: string;
  title: string;
  hook: string;
  outline: string[];
  caption: string;
  hashtags: string[];
  format: string;
  whyItFits: string;
  saved: boolean;
  postedAt?: string;
  createdAt?: string;
  generationId: string;
};

export type BrandMatch = {
  brand: string;
  category: string;
  whyMatch: string;
  dealType: DealType;
  sizeFit: string;
  contactHint: string;
};

export type Pitch = {
  id: string;
  brand: string;
  channel: "email" | "dm";
  status: PitchStatus;
  subject?: string;
  body: string;
  followUp: string;
  personalizationNotes: string;
  sentAt?: string;
  followUpAt?: string;
  dealValue?: number;
  notes?: string;
};

export type SearchResult = {
  url: string;
  title: string;
  snippet: string;
  type: "article" | "podcast" | "interview" | "feature" | "social" | "other";
  likely_about_user: number;
  reason: string;
  confirmed?: boolean;
};

export type Source = {
  id: string;
  kind: "url" | "paste" | "search_result";
  url?: string;
  title?: string;
  rawText: string;
  confirmed: boolean;
};

export type MediaKitData = {
  contactEmail: string;
  contactHandle: string;
  showRates: boolean;
  showProof: boolean;
  sportsProfile?: {
    sport: string;
    position: string;
    team: string;
    stats: string[];
    highlights: string[];
  };
};

export type DemoProfile = {
  id: string;
  fullName: string;
  handle: string;
  userType: UserType;
  platform: Platform;
  niche: string;
  city?: string;
  sport?: string;
  position?: string;
  team?: string;
  classYear?: number;
  level?: "HS" | "college" | "club" | "pro";
  isMinor?: boolean;
  guardianEmail?: string;
  followers: number;
  avgViews: number;
  engagementRate: number;
  plan: Plan;
  onboardedAt?: string;
  referralCode?: string;
  referredBy?: string | null;
  isAdmin?: boolean;
  planSource?: "stripe" | "comp" | "referral" | null;
  proUntil?: string | null;
};

export type DemoPersona = {
  key: "creator" | "athlete";
  profile: DemoProfile;
  sources: Source[];
  searchResults: SearchResult[];
  story: StoryData;
  storyConfirmed: boolean;
  voice: VoiceProfile;
  ideas: Idea[];
  brandMatches: BrandMatch[];
  pitches: Pitch[];
  mediaKit: MediaKitData;
  mediaKitPublic: boolean;
};
