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
      "referralCode": "maya8421",
      "referredBy": null,
      "isAdmin": true,
      "planSource": "stripe",
      "proUntil": null,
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
        "createdAt": "2025-11-01T12:00:00Z",
        "title": "Night-shift reset in 12 minutes",
        "hook": "I finish work at 7am and still train.",
        "outline": [
          "Clock-out hook",
          "12-min circuit",
          "Save for tomorrow"
        ],
        "caption": "Night shift? You still have twelve minutes. Save this.",
        "hashtags": [
          "#BusyBeginner",
          "#12MinWorkout",
          "#NightShift",
          "#NoGym",
          "#MayaMoves",
          "#HabitOverHype",
          "#ApartmentWorkout",
          "#FitnessTok",
          "#BeginnerFriendly",
          "#AustinFitness"
        ],
        "format": "TikTok video",
        "whyItFits": "Origin story + short-session pillar",
        "saved": true
      },
      {
        "id": "m-i2",
        "generationId": "m-g1",
        "createdAt": "2025-11-01T12:00:00Z",
        "title": "Apartment living-room circuit",
        "hook": "No gym. No excuses. One mat.",
        "outline": [
          "Show small space",
          "3 moves",
          "Finisher"
        ],
        "caption": "Living room only. Three moves. Twelve minutes.",
        "hashtags": [
          "#ApartmentWorkout",
          "#NoGymRequired",
          "#12MinWorkout",
          "#BusyBeginner",
          "#MayaMoves",
          "#HomeFitness",
          "#MicroWorkout",
          "#Consistency",
          "#FitnessTok",
          "#Beginners"
        ],
        "format": "TikTok video",
        "whyItFits": "No-gym value + beginner audience",
        "saved": true
      },
      {
        "id": "m-i3",
        "generationId": "m-g1",
        "createdAt": "2026-01-05T12:00:00Z",
        "title": "Busy calendar = shorter plan",
        "hook": "If your plan needs an hour, you will skip it.",
        "outline": [
          "Calendar fail",
          "12-min fix",
          "Challenge CTA"
        ],
        "caption": "Stop planning workouts you will skip. Try twelve.",
        "hashtags": [
          "#TimePoor",
          "#12MinWorkout",
          "#HabitBuilding",
          "#BusyBeginner",
          "#MayaMoves",
          "#FitnessTips",
          "#WorkoutTok",
          "#NoGuilt",
          "#Consistency",
          "#AustinTX"
        ],
        "format": "Reel",
        "whyItFits": "Pain point: no time",
        "saved": true
      },
      {
        "id": "m-i4",
        "generationId": "m-g1",
        "createdAt": "2026-01-05T12:00:00Z",
        "title": "Nurse tip: warm-up that fits scrubs life",
        "hook": "What I learned leaving night shifts.",
        "outline": [
          "Hospital habit",
          "Transfer to home",
          "Demo"
        ],
        "caption": "Hospital habits that still work at home.",
        "hashtags": [
          "#NurseLife",
          "#NightShift",
          "#12MinWorkout",
          "#MayaMoves",
          "#HealthTok",
          "#BeginnerFriendly",
          "#PracticalFitness",
          "#Wellness",
          "#Habit",
          "#Austin"
        ],
        "format": "TikTok video",
        "whyItFits": "Nurse credibility proof",
        "saved": false
      },
      {
        "id": "m-i5",
        "generationId": "m-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Beginner form check: squat",
        "hook": "If your knees cave, pause here.",
        "outline": [
          "Common mistake",
          "Cue",
          "3 reps"
        ],
        "caption": "Knees cave? Fix this cue before you load.",
        "hashtags": [
          "#FormCheck",
          "#SquatTips",
          "#BusyBeginner",
          "#MayaMoves",
          "#FitnessEducation",
          "#BeginnerFriendly",
          "#12MinWorkout",
          "#NoGym",
          "#StrengthBasics",
          "#FitTok"
        ],
        "format": "TikTok video",
        "whyItFits": "Beginner-first teaching",
        "saved": false
      },
      {
        "id": "m-i6",
        "generationId": "m-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Post-shift hydration myth",
        "hook": "Coffee is not a recovery plan.",
        "outline": [
          "Bad habit",
          "Swap",
          "CTA"
        ],
        "caption": "Swap the third coffee for this recovery habit.",
        "hashtags": [
          "#Recovery",
          "#Hydration",
          "#NightShift",
          "#MayaMoves",
          "#WellnessTok",
          "#BusyBeginner",
          "#HabitOverHype",
          "#FitnessTips",
          "#AustinFitness",
          "#Creator"
        ],
        "format": "Carousel",
        "whyItFits": "Wellness brand-fit categories",
        "saved": false
      },
      {
        "id": "m-i7",
        "generationId": "m-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Three moves for desk days",
        "hook": "Sitting 8 hours? Stand for twelve minutes.",
        "outline": [
          "Desk pain",
          "Standing circuit",
          "Save"
        ],
        "caption": "Desk day antidote: twelve standing minutes.",
        "hashtags": [
          "#DeskWorkout",
          "#OfficeFitness",
          "#12MinWorkout",
          "#BusyBeginner",
          "#MayaMoves",
          "#Mobility",
          "#NoGym",
          "#WorkFromHome",
          "#Habit",
          "#FitTok"
        ],
        "format": "Reel",
        "whyItFits": "Working professionals audience",
        "saved": false
      },
      {
        "id": "m-i8",
        "generationId": "m-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Consistency streak tracker",
        "hook": "Miss a day? Restart in twelve minutes.",
        "outline": [
          "Guilt myth",
          "Tiny restart",
          "Streak CTA"
        ],
        "caption": "Missed yesterday? Restart today in twelve.",
        "hashtags": [
          "#Consistency",
          "#HabitTracker",
          "#BusyBeginner",
          "#MayaMoves",
          "#NoGuilt",
          "#12MinWorkout",
          "#FitnessMotivation",
          "#Beginners",
          "#Austin",
          "#TikTokFitness"
        ],
        "format": "TikTok video",
        "whyItFits": "Consistency over intensity value",
        "saved": false
      },
      {
        "id": "m-i9",
        "generationId": "m-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Brand day: activewear that moves",
        "hook": "What I wear when I train in an apartment.",
        "outline": [
          "Fit check",
          "Why it works",
          "Honest note"
        ],
        "caption": "Apartment training kit — what actually moves with me.",
        "hashtags": [
          "#Activewear",
          "#FitCheck",
          "#MayaMoves",
          "#12MinWorkout",
          "#CreatorCollab",
          "#BusyBeginner",
          "#NoGym",
          "#AustinCreator",
          "#FitnessTok",
          "#HonestReview"
        ],
        "format": "TikTok video",
        "whyItFits": "Activewear brand-fit",
        "saved": false
      },
      {
        "id": "m-i10",
        "generationId": "m-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Sunday prep: 12-min menu",
        "hook": "Plan three short sessions, not a perfect week.",
        "outline": [
          "Sunday board",
          "3 slots",
          "Encourage"
        ],
        "caption": "Sunday plan: three twelve-minute sessions. That is enough.",
        "hashtags": [
          "#SundayPrep",
          "#WeeklyPlan",
          "#12MinWorkout",
          "#BusyBeginner",
          "#MayaMoves",
          "#HabitBuilding",
          "#FitnessTok",
          "#BeginnerFriendly",
          "#Consistency",
          "#NoGym"
        ],
        "format": "Carousel",
        "whyItFits": "Habit framing for beginners",
        "saved": false
      }
    ],
    "brandMatches": [
      {
        "brand": "Gymshark",
        "category": "Activewear",
        "whyMatch": "Beginner-first activewear fits apartment circuits and 18k micro audience.",
        "dealType": "paid",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Whoop",
        "category": "Wellness",
        "whyMatch": "Recovery story after night shifts pairs cleanly with wearable coaching.",
        "dealType": "gifted",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Liquid I.V.",
        "category": "Activewear",
        "whyMatch": "Hydration after shifts is a weekly content pillar for busy beginners.",
        "dealType": "affiliate",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Nike Training Club",
        "category": "Wellness",
        "whyMatch": "Short guided sessions match the 12-minute habit promise.",
        "dealType": "ambassador",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Therabody",
        "category": "Activewear",
        "whyMatch": "Recovery tools for nurses and desk workers — soft paid entry.",
        "dealType": "paid",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Olipop",
        "category": "Wellness",
        "whyMatch": "Low-hype wellness drink for creators who skip crash diets.",
        "dealType": "gifted",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Ritual",
        "category": "Activewear",
        "whyMatch": "Practical daily wellness for working professionals in the audience.",
        "dealType": "affiliate",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Alo Moves",
        "category": "Wellness",
        "whyMatch": "App workouts for no-gym beginners align with signature content.",
        "dealType": "ambassador",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Local physio",
        "category": "Activewear",
        "whyMatch": "Austin clinic partnership for form checks and gifted sessions.",
        "dealType": "paid",
        "sizeFit": "Micro",
        "contactHint": "Research creator portal"
      },
      {
        "brand": "Lululemon",
        "category": "Wellness",
        "whyMatch": "Premium activewear for living-room training — ambassador track.",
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
      "referralCode": "jordan5510",
      "referredBy": null,
      "isAdmin": false,
      "planSource": null,
      "proUntil": null,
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
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Film does not lie: closeout footwork",
        "hook": "Watch my left foot on this closeout.",
        "outline": [
          "Clip",
          "Mistake",
          "Fix"
        ],
        "caption": "Film does not lie. Left foot on the closeout.",
        "hashtags": [
          "#FilmSession",
          "#Basketball",
          "#NIL",
          "#JordanReyes",
          "#HoopsTok",
          "#Footwork",
          "#HighSchoolHoops",
          "#Process",
          "#SanAntonio",
          "#BasketballTips"
        ],
        "format": "TikTok video",
        "whyItFits": "Film breakdown signature content",
        "saved": true
      },
      {
        "id": "j-i2",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Handle drill: two-ball chaos",
        "hook": "If you can keep both alive, game pace feels slow.",
        "outline": [
          "Setup",
          "30s drill",
          "Challenge"
        ],
        "caption": "Two-ball chaos. Thirty seconds. Tag a teammate.",
        "hashtags": [
          "#HandleDrills",
          "#BasketballTraining",
          "#NIL",
          "#JordanReyes",
          "#BallHandling",
          "#Hoops",
          "#ProcessOverHype",
          "#SAHoops",
          "#Athlete",
          "#TikTokSports"
        ],
        "format": "TikTok video",
        "whyItFits": "Handle drills content pillar",
        "saved": true
      },
      {
        "id": "j-i3",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Community court: pay it forward",
        "hook": "Same court. Different kids every summer.",
        "outline": [
          "Court open",
          "Drill share",
          "Invite"
        ],
        "caption": "Community court reps. Come get better with us.",
        "hashtags": [
          "#CommunityCourts",
          "#PayItForward",
          "#Basketball",
          "#NIL",
          "#JordanReyes",
          "#SanAntonio",
          "#YouthSports",
          "#HoopsCulture",
          "#AthleteCreator",
          "#Local"
        ],
        "format": "Reel",
        "whyItFits": "Community courts signature",
        "saved": true
      },
      {
        "id": "j-i4",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Stats vs film: 42% three",
        "hook": "The percentage is nice. The form is the work.",
        "outline": [
          "Stat card",
          "Form cue",
          "Rep"
        ],
        "caption": "42% from three starts with form, not luck.",
        "hashtags": [
          "#ThreePoint",
          "#FilmSession",
          "#Basketball",
          "#NIL",
          "#JordanReyes",
          "#HoopsTok",
          "#ShootingForm",
          "#Process",
          "#Athlete",
          "#HighSchoolBB"
        ],
        "format": "TikTok video",
        "whyItFits": "Proof points + film teaching",
        "saved": false
      },
      {
        "id": "j-i5",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Pre-game fuel without the hype",
        "hook": "What I actually eat before tip.",
        "outline": [
          "Plate",
          "Why",
          "Avoid claim"
        ],
        "caption": "Pre-game fuel. No miracle claims — just what works.",
        "hashtags": [
          "#AthleteNutrition",
          "#PreGame",
          "#NIL",
          "#JordanReyes",
          "#BasketballLife",
          "#SportsNutrition",
          "#Process",
          "#SAHoops",
          "#Honest",
          "#AthleteCreator"
        ],
        "format": "Carousel",
        "whyItFits": "Nutrition brand-fit, avoids overclaim",
        "saved": false
      },
      {
        "id": "j-i6",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Local shop spotlight",
        "hook": "Support that kept our summer league running.",
        "outline": [
          "Shop intro",
          "Why local",
          "Thank"
        ],
        "caption": "Local partners make summer league possible.",
        "hashtags": [
          "#LocalBusiness",
          "#NIL",
          "#SanAntonio",
          "#JordanReyes",
          "#Community",
          "#Hoops",
          "#Athlete",
          "#SupportLocal",
          "#Basketball",
          "#Creator"
        ],
        "format": "TikTok video",
        "whyItFits": "Local businesses brand-fit",
        "saved": false
      },
      {
        "id": "j-i7",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Gear check: shoes that survive courts",
        "hook": "Outdoor concrete is ruthless.",
        "outline": [
          "Wear test",
          "Grip",
          "Honest"
        ],
        "caption": "Outdoor courts destroy shoes. Here is what held up.",
        "hashtags": [
          "#HoopsGear",
          "#BasketballShoes",
          "#NIL",
          "#JordanReyes",
          "#SportsGear",
          "#HonestReview",
          "#SAHoops",
          "#AthleteCreator",
          "#Basketball",
          "#Process"
        ],
        "format": "Reel",
        "whyItFits": "Sports gear category",
        "saved": false
      },
      {
        "id": "j-i8",
        "generationId": "j-g1",
        "createdAt": "2026-02-01T12:00:00Z",
        "title": "Summer league MVP mindset",
        "hook": "MVP is a week of boring habits.",
        "outline": [
          "Habit list",
          "Film",
          "Rest"
        ],
        "caption": "Summer league MVP was boring habits stacked.",
        "hashtags": [
          "#SummerLeague",
          "#MVP",
          "#NIL",
          "#JordanReyes",
          "#ProcessOverHype",
          "#Basketball",
          "#HoopsTok",
          "#Athlete",
          "#Mindset",
          "#SanAntonio"
        ],
        "format": "TikTok video",
        "whyItFits": "Achievement proof + humble voice",
        "saved": false
      }
    ],
    "brandMatches": [
      {
        "brand": "Local sporting goods",
        "category": "Local/sports",
        "whyMatch": "Local NIL partner already in community-court orbit.",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Smoothie shop",
        "category": "Local/sports",
        "whyMatch": "Neighborhood fuel content with guardian-safe messaging.",
        "dealType": "paid",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Under Armour",
        "category": "Local/sports",
        "whyMatch": "Sports gear reviews from outdoor court wear-tests.",
        "dealType": "affiliate",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Gatorade",
        "category": "Local/sports",
        "whyMatch": "Pre-game fuel content without alcohol/gambling conflicts.",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "HomeCourt",
        "category": "Local/sports",
        "whyMatch": "Training app that fits film + drill teaching style.",
        "dealType": "gifted",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Youth league",
        "category": "Local/sports",
        "whyMatch": "Camp/clinic ambassador angle for community courts.",
        "dealType": "paid",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Shoe reseller",
        "category": "Local/sports",
        "whyMatch": "Outdoor court wear-tests for honest gear content.",
        "dealType": "affiliate",
        "sizeFit": "Starter/local",
        "contactHint": "Owner DM / research"
      },
      {
        "brand": "Protein bar",
        "category": "Local/sports",
        "whyMatch": "Nutrition fit without alcohol/gambling conflicts.",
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
