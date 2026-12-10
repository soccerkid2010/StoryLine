import type { DemoPersona } from "./types";

export type PersonaKey = "maya" | "jordan";

export const PERSONAS: Record<PersonaKey, DemoPersona> = {
  "maya": {
    "key": "maya",
    "profile": {
      "id": "demo-maya",
      "fullName": "Maya Chen",
      "handle": "mayamoves",
      "userType": "creator",
      "platform": "tiktok",
      "niche": "fitness",
      "city": "Austin, TX",
      "followers": 18400,
      "avgViews": 42000,
      "engagementRate": 6.2,
      "plan": "pro",
      "onboardedAt": "2026-01-10T12:00:00Z"
    },
    "sources": [
      {
        "id": "m1",
        "kind": "url",
        "url": "https://www.tiktok.com/@mayamoves",
        "title": "TikTok",
        "rawText": "12-minute workouts for busy beginners",
        "confirmed": true
      },
      {
        "id": "m2",
        "kind": "paste",
        "title": "Bio",
        "rawText": "Ex-nurse teaching 12-minute workouts. No gym required.",
        "confirmed": true
      }
    ],
    "searchResults": [
      {
        "url": "https://austinwellness.example/maya",
        "title": "Nurse to creator: Maya Chen",
        "snippet": "Austin creator @mayamoves on short workouts.",
        "type": "feature",
        "likely_about_user": 0.94,
        "reason": "Name+handle",
        "confirmed": true
      },
      {
        "url": "https://podcast.example/ep42",
        "title": "Move Better Ep 42",
        "snippet": "Maya on night-shift habits.",
        "type": "podcast",
        "likely_about_user": 0.88,
        "reason": "Name+niche",
        "confirmed": true
      },
      {
        "url": "https://news.example/ballet",
        "title": "Maya Chen joins ballet",
        "snippet": "Different Maya.",
        "type": "article",
        "likely_about_user": 0.2,
        "reason": "Name only",
        "confirmed": false
      },
      {
        "url": "https://local.example/yoga",
        "title": "Maya Moves yoga Denver",
        "snippet": "Unclear link.",
        "type": "other",
        "likely_about_user": 0.35,
        "reason": "Similar brand",
        "confirmed": false
      }
    ],
    "story": {
      "oneLiner": "Former night-shift nurse who built a 12-minute workout habit for busy beginners",
      "shortBio": "Ex-nurse teaching 12-minute workouts for busy beginners. No gym. No guilt.",
      "aboutMe": "I spent years finishing night shifts at 7 a.m. and still trying to squeeze in a workout. Most plans asked for an hour I didn't have, so I built a 12-minute routine that stuck. Now I help busy beginners train anywhere.",
      "origin": "After years of night shifts, twelve minutes was the plan that fit.",
      "values": [
        "Consistency over intensity",
        "No gym required",
        "Beginner-first",
        "Habit over hype"
      ],
      "audience": {
        "who": "Busy beginners and working professionals",
        "painPoints": [
          "No time",
          "Gym intimidation",
          "Burnout"
        ],
        "whyTheyFollow": "Practical short workouts"
      },
      "signatureContent": [
        "12-minute circuits",
        "Night-shift tips",
        "Apartment moves"
      ],
      "proofPoints": [
        {
          "text": "Featured in Austin Wellness",
          "sourceUrl": "https://austinwellness.example/maya"
        },
        {
          "text": "18.4k TikTok · 6.2% engagement"
        },
        {
          "text": "Move Better podcast Ep 42",
          "sourceUrl": "https://podcast.example/ep42"
        }
      ],
      "brandFit": {
        "categories": [
          "Activewear",
          "Fitness apps",
          "Nutrition"
        ],
        "avoid": [
          "Crash diets"
        ]
      },
      "confidence": "high",
      "missingInfo": [
        "Prior brand partners?"
      ]
    },
    "storyConfirmed": true,
    "voice": {
      "toneWords": [
        "direct",
        "warm",
        "practical"
      ],
      "sentenceLength": "short",
      "emojiUse": "light",
      "phrases": [
        "You have time.",
        "Twelve minutes."
      ],
      "avoid": [
        "Grindset"
      ]
    },
    "ideas": [
      {
        "id": "m-i1",
        "generationId": "m-g1",
        "title": "Idea 1: 12-min session",
        "hook": "Hook 1 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 1 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": true
      },
      {
        "id": "m-i2",
        "generationId": "m-g1",
        "title": "Idea 2: 12-min session",
        "hook": "Hook 2 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 2 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": true
      },
      {
        "id": "m-i3",
        "generationId": "m-g1",
        "title": "Idea 3: 12-min session",
        "hook": "Hook 3 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 3 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": true
      },
      {
        "id": "m-i4",
        "generationId": "m-g1",
        "title": "Idea 4: 12-min session",
        "hook": "Hook 4 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 4 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "m-i5",
        "generationId": "m-g1",
        "title": "Idea 5: 12-min session",
        "hook": "Hook 5 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 5 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "m-i6",
        "generationId": "m-g1",
        "title": "Idea 6: 12-min session",
        "hook": "Hook 6 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 6 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "m-i7",
        "generationId": "m-g1",
        "title": "Idea 7: 12-min session",
        "hook": "Hook 7 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 7 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "m-i8",
        "generationId": "m-g1",
        "title": "Idea 8: 12-min session",
        "hook": "Hook 8 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 8 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "m-i9",
        "generationId": "m-g1",
        "title": "Idea 9: 12-min session",
        "hook": "Hook 9 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 9 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "m-i10",
        "generationId": "m-g1",
        "title": "Idea 10: 12-min session",
        "hook": "Hook 10 for busy beginners",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Hook 10 for busy beginners Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      }
    ],
    "brandMatches": [
      {
        "brand": "Gymshark",
        "category": "Activewear",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "paid",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Whoop",
        "category": "Wellness",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "gifted",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Liquid I.V.",
        "category": "Activewear",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "affiliate",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Nike Training Club",
        "category": "Wellness",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "ambassador",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Therabody",
        "category": "Activewear",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "paid",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Olipop",
        "category": "Wellness",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "gifted",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Ritual",
        "category": "Activewear",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "affiliate",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Alo Moves",
        "category": "Wellness",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "ambassador",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Local physio",
        "category": "Activewear",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "paid",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Lululemon",
        "category": "Wellness",
        "whyMatch": "Matches brandFit + beginner audience",
        "dealType": "gifted",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      }
    ],
    "pitches": [
      {
        "id": "mp1",
        "brand": "Gymshark",
        "channel": "email",
        "status": "sent",
        "subject": "12-min × Gymshark",
        "body": "Hi — I'm Maya (@mayamoves). Draft only, never auto-sent.",
        "followUp": "Circling back.",
        "personalizationNotes": "Lead with nurse origin",
        "sentAt": "2026-02-01T15:00:00Z",
        "followUpAt": "2026-02-08T15:00:00Z",
        "dealValue": 1200
      },
      {
        "id": "mp2",
        "brand": "Liquid I.V.",
        "channel": "dm",
        "status": "replied",
        "body": "Gifted collab idea.",
        "followUp": "Checking in.",
        "personalizationNotes": "Casual",
        "sentAt": "2026-01-20T12:00:00Z",
        "dealValue": 0
      },
      {
        "id": "mp3",
        "brand": "Whoop",
        "channel": "email",
        "status": "negotiating",
        "subject": "Habit tracking",
        "body": "Draft pitch.",
        "followUp": "Happy to chat.",
        "personalizationNotes": "Habit",
        "sentAt": "2026-01-28T10:00:00Z",
        "dealValue": 1800
      },
      {
        "id": "mp4",
        "brand": "Therabody",
        "channel": "email",
        "status": "deal",
        "subject": "Recovery",
        "body": "Accepted.",
        "followUp": "",
        "personalizationNotes": "",
        "sentAt": "2025-12-10T09:00:00Z",
        "dealValue": 2500
      },
      {
        "id": "mp5",
        "brand": "Olipop",
        "channel": "dm",
        "status": "draft",
        "body": "Draft wellness pitch.",
        "followUp": "In 6 days.",
        "personalizationNotes": ""
      },
      {
        "id": "mp6",
        "brand": "Ritual",
        "channel": "email",
        "status": "declined",
        "subject": "Affiliate",
        "body": "Intro.",
        "followUp": "",
        "personalizationNotes": "",
        "sentAt": "2025-11-02T14:00:00Z"
      },
      {
        "id": "mp7",
        "brand": "Nike Training Club",
        "channel": "email",
        "status": "sent",
        "subject": "Beginner series",
        "body": "Series idea.",
        "followUp": "Following up.",
        "personalizationNotes": "App",
        "sentAt": "2026-02-05T16:00:00Z",
        "followUpAt": "2026-02-12T16:00:00Z",
        "dealValue": 900
      },
      {
        "id": "mp8",
        "brand": "Austin Physio",
        "channel": "dm",
        "status": "replied",
        "body": "Local form-check lives.",
        "followUp": "Coffee?",
        "personalizationNotes": "Local",
        "sentAt": "2026-01-15T11:00:00Z",
        "dealValue": 300
      }
    ],
    "mediaKit": {
      "contactEmail": "hello@mayamoves.example",
      "contactHandle": "@mayamoves",
      "showRates": true,
      "showProof": true
    },
    "mediaKitPublic": true
  },
  "jordan": {
    "key": "jordan",
    "profile": {
      "id": "demo-jordan",
      "fullName": "Jordan Reyes",
      "handle": "jreyes_hoops",
      "userType": "athlete",
      "platform": "instagram",
      "niche": "basketball",
      "city": "San Antonio, TX",
      "sport": "Basketball",
      "position": "Point guard",
      "team": "Westfield High",
      "classYear": 2027,
      "level": "HS",
      "isMinor": true,
      "guardianEmail": "parent@reyes.example",
      "followers": 2100,
      "avgViews": 4800,
      "engagementRate": 8.1,
      "plan": "free",
      "onboardedAt": "2026-02-01T12:00:00Z"
    },
    "sources": [
      {
        "id": "j1",
        "kind": "url",
        "url": "https://www.instagram.com/jreyes_hoops",
        "title": "IG",
        "rawText": "PG · Westfield · 2027",
        "confirmed": true
      },
      {
        "id": "j2",
        "kind": "paste",
        "title": "Story",
        "rawText": "Smallest kid → assists-first point guard.",
        "confirmed": true
      }
    ],
    "searchResults": [
      {
        "url": "https://sa-sports.example/reyes",
        "title": "Westfield's Reyes",
        "snippet": "Junior PG Jordan Reyes.",
        "type": "feature",
        "likely_about_user": 0.91,
        "reason": "School+sport",
        "confirmed": true
      },
      {
        "url": "https://maxpreps.example/reyes",
        "title": "MaxPreps profile",
        "snippet": "Westfield stats.",
        "type": "other",
        "likely_about_user": 0.85,
        "reason": "Roster",
        "confirmed": true
      },
      {
        "url": "https://news.example/soccer",
        "title": "Jordan Reyes soccer",
        "snippet": "Different athlete.",
        "type": "article",
        "likely_about_user": 0.18,
        "reason": "Name only",
        "confirmed": false
      },
      {
        "url": "https://podcast.example/unclear",
        "title": "Texas Hoops guest?",
        "snippet": "Unclear.",
        "type": "podcast",
        "likely_about_user": 0.4,
        "reason": "Low confidence",
        "confirmed": false
      }
    ],
    "story": {
      "oneLiner": "High school point guard turning film study and assists into a personal brand for NIL",
      "shortBio": "Westfield HS PG (2027). Assists-first. Open to local NIL that fits school rules.",
      "aboutMe": "I grew up as the smallest kid in every gym and learned to win with vision. As Westfield's point guard I care about making teammates better — and building a brand around work ethic for NIL that fits who I am.",
      "origin": "Cut from middle-school AAU, I spent a year on handles and film.",
      "values": [
        "Team first",
        "Film & preparation",
        "Community",
        "Academic balance"
      ],
      "audience": {
        "who": "Young players, local fans, parents",
        "painPoints": [
          "Flash over fundamentals",
          "Unclear NIL"
        ],
        "whyTheyFollow": "Real skill work"
      },
      "signatureContent": [
        "Film breakdowns",
        "Handle drills",
        "Community courts"
      ],
      "proofPoints": [
        {
          "text": "11.4 PPG / 6.2 APG / 42% 3PT"
        },
        {
          "text": "SA Sports feature",
          "sourceUrl": "https://sa-sports.example/reyes"
        },
        {
          "text": "Summer league MVP 2025"
        }
      ],
      "brandFit": {
        "categories": [
          "Local businesses",
          "Sports gear",
          "Nutrition"
        ],
        "avoid": [
          "Alcohol",
          "Gambling"
        ]
      },
      "confidence": "medium",
      "missingInfo": [
        "Confirm NIL categories with athletic dept"
      ]
    },
    "storyConfirmed": true,
    "voice": {
      "toneWords": [
        "humble",
        "focused",
        "clear"
      ],
      "sentenceLength": "medium",
      "emojiUse": "none",
      "phrases": [
        "Film doesn't lie.",
        "Process over hype."
      ],
      "avoid": [
        "Guaranteed D1"
      ]
    },
    "ideas": [
      {
        "id": "j-i1",
        "generationId": "j-g1",
        "title": "Hoops idea 1",
        "hook": "Film cue 1",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 1 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": true
      },
      {
        "id": "j-i2",
        "generationId": "j-g1",
        "title": "Hoops idea 2",
        "hook": "Film cue 2",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 2 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": true
      },
      {
        "id": "j-i3",
        "generationId": "j-g1",
        "title": "Hoops idea 3",
        "hook": "Film cue 3",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 3 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "j-i4",
        "generationId": "j-g1",
        "title": "Hoops idea 4",
        "hook": "Film cue 4",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 4 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "j-i5",
        "generationId": "j-g1",
        "title": "Hoops idea 5",
        "hook": "Film cue 5",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 5 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "j-i6",
        "generationId": "j-g1",
        "title": "Hoops idea 6",
        "hook": "Film cue 6",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 6 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "j-i7",
        "generationId": "j-g1",
        "title": "Hoops idea 7",
        "hook": "Film cue 7",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 7 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      },
      {
        "id": "j-i8",
        "generationId": "j-g1",
        "title": "Hoops idea 8",
        "hook": "Film cue 8",
        "outline": [
          "Hook beat",
          "Value beat",
          "CTA beat"
        ],
        "caption": "Film cue 8 Save this for later.",
        "hashtags": [
          "#fit1",
          "#fit2",
          "#fit3",
          "#fit4",
          "#fit5",
          "#fit6",
          "#fit7",
          "#fit8",
          "#fit9",
          "#fit10"
        ],
        "format": "TikTok video",
        "whyItFits": "Fits story pillars",
        "saved": false
      }
    ],
    "brandMatches": [
      {
        "brand": "Local sporting goods",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Smoothie shop",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "paid",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Under Armour",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "affiliate",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Gatorade",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "HomeCourt",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Youth league",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "paid",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Shoe reseller",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "affiliate",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Protein bar",
        "category": "Local/sports",
        "whyMatch": "Local NIL + athlete fit",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      }
    ],
    "pitches": [
      {
        "id": "jp1",
        "brand": "Neighborhood smoothie shop",
        "channel": "dm",
        "status": "sent",
        "body": "Team smoothie Reel — parent will co-sign.",
        "followUp": "Checking in.",
        "personalizationNotes": "Guardian",
        "sentAt": "2026-02-10T18:00:00Z",
        "followUpAt": "2026-02-17T18:00:00Z",
        "dealValue": 0
      },
      {
        "id": "jp2",
        "brand": "Local sporting goods",
        "channel": "email",
        "status": "draft",
        "subject": "Camp + gear",
        "body": "Draft.",
        "followUp": "In 6 days.",
        "personalizationNotes": ""
      },
      {
        "id": "jp3",
        "brand": "City youth league",
        "channel": "email",
        "status": "replied",
        "subject": "Skills clinic",
        "body": "Saturday clinic.",
        "followUp": "",
        "personalizationNotes": "Appearance",
        "sentAt": "2026-02-01T14:00:00Z",
        "dealValue": 150
      },
      {
        "id": "jp4",
        "brand": "HomeCourt",
        "channel": "dm",
        "status": "declined",
        "body": "Affiliate intro.",
        "followUp": "",
        "personalizationNotes": "",
        "sentAt": "2026-01-05T12:00:00Z"
      }
    ],
    "mediaKit": {
      "contactEmail": "bookings@jreyes.example",
      "contactHandle": "@jreyes_hoops",
      "showRates": true,
      "showProof": true,
      "sportsProfile": {
        "sport": "Basketball",
        "position": "Point guard",
        "team": "Westfield High",
        "stats": [
          "11.4 PPG",
          "6.2 APG",
          "42% 3PT"
        ],
        "highlights": [
          "https://hudl.example/jreyes"
        ]
      }
    },
    "mediaKitPublic": true
  }
} as unknown as Record<PersonaKey, DemoPersona>;

export const DEFAULT_PERSONA: PersonaKey = "maya";

export function clonePersona(key: PersonaKey): DemoPersona {
  return structuredClone(PERSONAS[key]);
}
