// AI Analysis Engine - Algorithmic sentiment analysis and recovery planning

const NEGATIVE_WORDS = [
  "hurt", "pain", "crying", "cry", "hate", "angry", "mad", "betrayed", "cheated", "lied",
  "broke", "sad", "depressed", "lonely", "lost", "hopeless", "worthless", "abandoned",
  "rejected", "used", "manipulated", "gaslighted", "toxic", "abused", "controlled",
  "jealous", "insecure", "anxious", "scared", "devastated", "shattered", "crushed",
  "heartbroken", "miserable", "terrible", "awful", "worst", "nightmare", "trauma",
  "suffer", "blame", "guilt", "shame", "regret", "mistake", "failure", "empty",
  "numb", "confused", "betrayal", "cheat", "lie", "unfaithful", "disrespect"
];

const POSITIVE_WORDS = [
  "hope", "better", "growth", "learn", "strong", "happy", "grateful", "moving",
  "forward", "healing", "peace", "accept", "understand", "free", "relief", "glad",
  "positive", "improve", "progress", "strength", "courage", "brave", "confident",
  "worthy", "deserve", "love", "self", "care", "mindful", "calm", "okay", "fine",
  "good", "great", "wonderful", "blessed", "thankful", "optimistic"
];

const RED_FLAG_PATTERNS = {
  manipulation: ["manipulat", "control", "guilt trip", "made me feel", "always my fault", "threaten", "blackmail", "coerce"],
  gaslighting: ["gaslight", "crazy", "imagining", "never happened", "overreact", "too sensitive", "making it up", "you're wrong"],
  jealousy: ["jealous", "possessive", "couldn't talk to", "checked my phone", "followed me", "stalk", "suspicious", "accused"],
  emotionalNeglect: ["ignored", "didn't care", "never there", "emotionally unavailable", "cold", "distant", "shut down", "silent treatment", "stonewalling"],
  communicationIssues: ["never talked", "wouldn't listen", "yelling", "screaming", "shut me out", "avoided", "passive aggressive", "refused to discuss"],
  loveBombing: ["too fast", "love bomb", "overwhelming", "constant attention", "moved too quickly", "obsess"],
  codependency: ["couldn't live without", "need them", "nothing without", "identity", "whole world", "everything to me", "can't function"],
};

const GREEN_FLAG_PATTERNS = [
  "respect", "communicate", "support", "trust", "honest", "kind", "gentle",
  "understanding", "patient", "grow together", "equal", "healthy"
];

function countWordMatches(text: string, words: string[]): number {
  const lower = text.toLowerCase();
  return words.reduce((count, word) => {
    const regex = new RegExp(word, "gi");
    const matches = lower.match(regex);
    return count + (matches ? matches.length : 0);
  }, 0);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export interface EmotionalAnalysis {
  emotionalState: string;
  angerLevel: number;
  sadnessLevel: number;
  attachmentLevel: number;
  recoveryReadiness: number;
  toxicityScore: number;
  emotionalDependency: number;
  recoveryScore: {
    emotionalStability: number;
    acceptance: number;
    healingProgress: number;
    overall: number;
  };
}

export function analyzeEmotions(story: string, initiator: string, timeSinceBreakup: string, duration: string): EmotionalAnalysis {
  const negCount = countWordMatches(story, NEGATIVE_WORDS);
  const posCount = countWordMatches(story, POSITIVE_WORDS);
  const wordCount = story.split(/\s+/).length;
  const ratio = wordCount > 0 ? (negCount - posCount) / Math.max(wordCount * 0.1, 1) : 0;

  // Time factor: more time = more healing
  let timeFactor = 0;
  const tl = timeSinceBreakup.toLowerCase();
  if (tl.includes("year")) timeFactor = 0.8;
  else if (tl.includes("month")) {
    const m = parseInt(tl) || 1;
    timeFactor = Math.min(0.7, m * 0.1);
  } else if (tl.includes("week")) {
    const w = parseInt(tl) || 1;
    timeFactor = Math.min(0.3, w * 0.05);
  } else {
    timeFactor = 0.05;
  }

  // Duration factor: longer relationships = harder recovery
  let durationFactor = 0.5;
  const dl = duration.toLowerCase();
  if (dl.includes("year")) {
    const y = parseInt(dl) || 1;
    durationFactor = Math.min(1, y * 0.15 + 0.3);
  } else if (dl.includes("month")) {
    const m = parseInt(dl) || 1;
    durationFactor = Math.min(0.6, m * 0.05 + 0.1);
  }

  // Initiator factor
  const initiatorFactor = initiator.toLowerCase().includes("them") || initiator.toLowerCase().includes("partner") ? 0.3 : initiator.toLowerCase().includes("mutual") ? 0.15 : 0;

  const rawSadness = clamp(40 + ratio * 30 + durationFactor * 20 - timeFactor * 30 + initiatorFactor * 15, 10, 95);
  const rawAnger = clamp(30 + ratio * 25 + initiatorFactor * 20 - timeFactor * 25, 5, 90);
  const rawAttachment = clamp(50 + durationFactor * 30 - timeFactor * 40, 10, 95);
  const rawRecovery = clamp(30 + timeFactor * 50 + posCount * 3 - negCount * 2, 10, 90);
  const rawToxicity = clamp(countWordMatches(story, Object.values(RED_FLAG_PATTERNS).flat()) * 8, 0, 95);
  const rawDependency = clamp(rawAttachment * 0.7 + (1 - timeFactor) * 30, 10, 90);

  let emotionalState = "Processing";
  if (rawSadness > 70) emotionalState = "Deeply Hurting";
  else if (rawSadness > 50 && rawAnger > 50) emotionalState = "Conflicted & Angry";
  else if (rawSadness > 50) emotionalState = "Grieving";
  else if (rawRecovery > 60) emotionalState = "Healing";
  else if (rawAnger > 60) emotionalState = "Resentful";
  else emotionalState = "Processing";

  const emotionalStability = clamp(100 - rawSadness * 0.4 - rawAnger * 0.3 + timeFactor * 30, 15, 90);
  const acceptance = clamp(rawRecovery * 0.8 + timeFactor * 30 - rawAttachment * 0.2, 10, 90);
  const healingProgress = clamp(timeFactor * 60 + posCount * 5 - negCount * 2 + 20, 10, 90);
  const overall = Math.round((emotionalStability + acceptance + healingProgress) / 3);

  return {
    emotionalState,
    angerLevel: Math.round(rawAnger),
    sadnessLevel: Math.round(rawSadness),
    attachmentLevel: Math.round(rawAttachment),
    recoveryReadiness: Math.round(rawRecovery),
    toxicityScore: Math.round(rawToxicity),
    emotionalDependency: Math.round(rawDependency),
    recoveryScore: {
      emotionalStability: Math.round(emotionalStability),
      acceptance: Math.round(acceptance),
      healingProgress: Math.round(healingProgress),
      overall,
    },
  };
}

export interface RedFlagResult {
  redFlags: { category: string; description: string; severity: string }[];
  yellowFlags: { category: string; description: string }[];
  greenFlags: string[];
}

export function detectRedFlags(story: string): RedFlagResult {
  const lower = story.toLowerCase();
  const redFlags: { category: string; description: string; severity: string }[] = [];
  const yellowFlags: { category: string; description: string }[] = [];
  const greenFlags: string[] = [];

  const categoryLabels: Record<string, string> = {
    manipulation: "Manipulation",
    gaslighting: "Gaslighting",
    jealousy: "Jealousy & Possessiveness",
    emotionalNeglect: "Emotional Neglect",
    communicationIssues: "Communication Issues",
    loveBombing: "Love Bombing",
    codependency: "Codependency",
  };

  const descriptions: Record<string, string> = {
    manipulation: "Signs of manipulative behavior detected in your story. This includes guilt-tripping, threatening, or coercive control.",
    gaslighting: "Possible gaslighting patterns found. Your reality may have been questioned or dismissed by your partner.",
    jealousy: "Excessive jealousy or possessive behavior identified. Healthy relationships are built on trust, not surveillance.",
    emotionalNeglect: "Emotional unavailability or neglect patterns detected. Everyone deserves a partner who is emotionally present.",
    communicationIssues: "Significant communication problems identified. Healthy relationships require open, respectful dialogue.",
    loveBombing: "Possible love bombing behavior detected. Overwhelming early attention can be a manipulation tactic.",
    codependency: "Signs of codependent patterns detected. Your identity and worth exist independently of any relationship.",
  };

  for (const [category, patterns] of Object.entries(RED_FLAG_PATTERNS)) {
    const matchCount = patterns.reduce((c, p) => c + (lower.includes(p) ? 1 : 0), 0);
    if (matchCount >= 2) {
      redFlags.push({
        category: categoryLabels[category],
        description: descriptions[category],
        severity: matchCount >= 3 ? "High" : "Medium",
      });
    } else if (matchCount === 1) {
      yellowFlags.push({
        category: categoryLabels[category],
        description: `Mild signs of ${categoryLabels[category].toLowerCase()} were noted. Keep this in mind for future relationships.`,
      });
    }
  }

  GREEN_FLAG_PATTERNS.forEach((pattern) => {
    if (lower.includes(pattern)) {
      greenFlags.push(`Your story mentions "${pattern}" — this shows awareness of healthy relationship qualities.`);
    }
  });

  if (greenFlags.length === 0) {
    greenFlags.push("You're taking the first step by reflecting on your relationship. That takes courage.");
  }

  return { redFlags, yellowFlags, greenFlags };
}

export interface RecoveryPlan {
  week1: { activities: string[]; journalingPrompts: string[]; socialTasks: string[] };
  week2: { newHabits: string[]; selfImprovement: string[] };
  month1: { longTermGoals: string[]; confidenceExercises: string[] };
}

export function generateRecoveryPlan(analysis: EmotionalAnalysis): RecoveryPlan {
  const isHighSadness = analysis.sadnessLevel > 60;
  const isHighAnger = analysis.angerLevel > 60;
  const isHighAttachment = analysis.attachmentLevel > 60;

  return {
    week1: {
      activities: [
        "Take a 20-minute walk in nature each day — fresh air heals",
        isHighSadness ? "Allow yourself to cry — set a 15-minute \"grief window\" then do something gentle" : "Practice 5 minutes of gratitude journaling each morning",
        "Rearrange one room in your home — new space, new energy",
        "Cook yourself a favorite meal — self-nourishment matters",
        isHighAnger ? "Try a high-intensity workout to channel anger productively" : "Try a calming yoga or stretching routine before bed",
        "Digital detox: remove or mute your ex on social media",
        "Create a comfort playlist of songs that make you feel empowered",
      ],
      journalingPrompts: [
        "What are 3 things you learned about yourself from this relationship?",
        "Write a letter to your ex that you'll never send. Say everything.",
        "Describe your ideal day 6 months from now.",
        "What boundaries will you set in your next relationship?",
        "List 5 things you're grateful for that have nothing to do with romance.",
      ],
      socialTasks: [
        "Reach out to one friend you haven't talked to in a while",
        "Accept one social invitation this week, even if you don't feel like it",
        "Have a phone call (not text) with someone who cares about you",
      ],
    },
    week2: {
      newHabits: [
        "Start a morning routine: hydrate, stretch, 5 min meditation",
        "Begin reading a book on personal growth or a fiction novel for escape",
        isHighAttachment ? "Practice the \"5-5-5\" rule: Will this matter in 5 days, 5 months, 5 years?" : "Set one small goal each day and celebrate completing it",
        "Try a new hobby you've always been curious about",
        "Establish a consistent sleep schedule — healing happens during rest",
      ],
      selfImprovement: [
        "Take an online course in something that excites you",
        "Start a fitness routine — even 15 minutes counts",
        "Practice saying kind things to yourself in the mirror (yes, really)",
        "Declutter your space — physical order helps mental clarity",
        "Learn to cook a new recipe each week",
      ],
    },
    month1: {
      longTermGoals: [
        "Define 3 personal goals unrelated to relationships",
        "Create a vision board for your next chapter",
        "Start saving for something exciting — a trip, a course, a dream",
        "Reconnect with passions you may have neglected during the relationship",
        "Consider talking to a therapist or counselor for professional support",
      ],
      confidenceExercises: [
        "Write down 3 compliments you'd give yourself — read them daily",
        "Do one thing each week that scares you slightly (growth zone!)",
        "Volunteer or help someone — purpose heals",
        "Take yourself on a solo date — movie, dinner, or museum",
        "Create a \"wins\" journal — log every small victory",
      ],
    },
  };
}

export function generateFutureSelf(analysis: EmotionalAnalysis, story: string): { prediction: string; letter: string } {
  const score = analysis.recoveryScore.overall;
  const isHighRecovery = score > 50;

  const predictions = [
    isHighRecovery
      ? "Six months from now, you'll look back at this moment and feel proud of how far you've come. You'll be focused on personal growth, deeper friendships, and discovering parts of yourself you forgot existed."
      : "Six months from now, the sharp pain will have dulled into a quiet wisdom. You'll have learned to sit with discomfort and transform it into strength. The person you're becoming is someone your past self would admire.",
    "You'll have developed new routines that bring you joy. Maybe it's morning runs, evening cooking, or weekend adventures with friends. The empty spaces your ex left will be filled with things that are truly yours.",
    analysis.attachmentLevel > 60
      ? "Your attachment patterns will shift. You'll learn that love doesn't mean losing yourself, and that being alone isn't the same as being lonely. You'll feel complete on your own."
      : "Your emotional independence will be your superpower. You'll approach future relationships from a place of wholeness, not need.",
  ];

  const letter = `Dear Future You,

I know right now everything feels heavy. The mornings are hard, the nights are harder, and sometimes you wonder if this ache will ever fade. I'm writing to tell you: it does.

${isHighRecovery
      ? "You're already showing incredible resilience. That strength you feel flickering inside? It's about to become a wildfire of growth and self-discovery."
      : "Even though it doesn't feel like it, every tear is washing away what no longer serves you. Every hard day is building the foundation for an incredible comeback."
    }

In six months, you won't be the same person. You'll be stronger, wiser, and more compassionate — both toward yourself and others. The breakup that felt like an ending? It was actually the beginning of the most important relationship you'll ever have: the one with yourself.

You deserve love that doesn't hurt. You deserve peace that isn't conditional. And you deserve to wake up excited about your own life.

Keep going. The best chapters haven't been written yet.

With love and belief in you,
Your Future Self 💛`;

  return {
    prediction: predictions.join("\n\n"),
    letter,
  };
}

export function generateExMessages(exPersonality: string, breakupReason: string): { oneMonth: string; threeMonths: string; oneYear: string } {
  const personality = exPersonality.toLowerCase();
  const reason = breakupReason.toLowerCase();

  const isNarcissistic = personality.includes("narciss") || personality.includes("selfish") || personality.includes("ego");
  const isAvoidant = personality.includes("avoidant") || personality.includes("distant") || personality.includes("cold");
  const isAnxious = personality.includes("anxious") || personality.includes("clingy") || personality.includes("needy");

  let oneMonth: string, threeMonths: string, oneYear: string;

  if (isNarcissistic) {
    oneMonth = `"Hey, I've been thinking about you. No one really gets me like you did. I know things weren't perfect, but we had something special, right? 😏"`;
    threeMonths = `"I saw you're doing well on social media. Glad to see you're keeping busy. Just remember, no one will care about you like I did."`;
    oneYear = `"Happy New Year or whatever. I've changed a lot. You probably wouldn't even recognize me. Anyway, hope you're good. Or whatever."`;
  } else if (isAvoidant) {
    oneMonth = `*Radio silence* (Avoidant types typically don't reach out this early — they're processing in their own bubble)`;
    threeMonths = `"Hey. I know it's been a while. I've been doing a lot of thinking. Not sure what to say but I hope you're okay."`;
    oneYear = `"I was cleaning out my apartment and found that thing you left. Want me to drop it off, or... we could grab coffee? No pressure."`;
  } else if (isAnxious) {
    oneMonth = `"I miss you so much. I can't stop thinking about what went wrong. Can we please just talk? I promise I'll be different this time. 💔"`;
    threeMonths = `"I've been going to therapy and working on myself. I know I had issues with ${reason.includes("space") ? "giving you space" : "communication"}. I just wanted you to know I'm trying."`;
    oneYear = `"I saw something today that reminded me of you and smiled instead of cried. I think that's progress. I hope you've found what makes you happy."`;
  } else {
    oneMonth = `"Hey, I hope you're doing alright. I've been thinking about us and ${reason || "everything"}. Not sure why I'm texting. Just wanted to check in."`;
    threeMonths = `"Ran into your friend today. They said you're doing well. That made me happy and sad at the same time. Weird, right?"`;
    oneYear = `"Happy anniversary of... well, you know. It's strange how time works. I've grown a lot and I hope you have too. Wishing you the best, genuinely."`;
  }

  return { oneMonth, threeMonths, oneYear };
}

export function generateTimeline(analysis: EmotionalAnalysis, timeSinceBreakup: string): {
  past: { event: string; emotion: string }[];
  present: { stage: string; description: string };
  future: { milestone: string; timeframe: string }[];
} {
  return {
    past: [
      { event: "The Breakup", emotion: "Shock & Denial" },
      { event: "First Week Without Them", emotion: "Overwhelming Grief" },
      { event: "Realizing It's Real", emotion: "Deep Sadness" },
      { event: "The Anger Phase", emotion: "Frustration & Resentment" },
      { event: "Starting to Process", emotion: "Reflection" },
    ],
    present: {
      stage: analysis.emotionalState,
      description: analysis.recoveryScore.overall > 50
        ? "You're making real progress. The pain isn't gone, but you're learning to carry it differently."
        : "You're in the thick of healing. This is the hardest part, but also where the most growth happens.",
    },
    future: [
      { milestone: "First Good Day Without Thinking About Them", timeframe: "2-4 weeks" },
      { milestone: "Rediscovering Personal Joy", timeframe: "1-2 months" },
      { milestone: "Feeling Genuinely Happy Alone", timeframe: "2-3 months" },
      { milestone: "Openness to New Connections", timeframe: "3-6 months" },
      { milestone: "Complete Emotional Freedom", timeframe: "6-12 months" },
    ],
  };
}

export function generateTherapistResponse(message: string, history: { role: string; content: string }[]): string {
  const lower = message.toLowerCase();
  const contextLen = history.length;

  // Greeting
  if (contextLen <= 1 || lower.includes("hello") || lower.includes("hi ") || lower === "hi" || lower === "hey") {
    return "Hi there 💛 I'm here to listen and support you through this. Whatever you're feeling right now is valid. What's on your mind today?";
  }

  // Missing ex
  if (lower.includes("miss") && (lower.includes("ex") || lower.includes("them") || lower.includes("him") || lower.includes("her"))) {
    return "Missing someone you cared about is completely natural — it means you had real feelings, and that's not weakness, it's humanity. 💛\n\nBut here's the thing: you can miss someone and still know they're not right for you. Those two truths can coexist.\n\nTry this: when the missing feeling hits, acknowledge it (\"I miss them, and that's okay\"), then redirect your energy to something that nourishes YOU. What's one thing you used to enjoy that you haven't done in a while?";
  }

  // Want them back
  if (lower.includes("want them back") || lower.includes("get back together") || lower.includes("take me back")) {
    return "That desire to go back is your brain craving the familiar comfort, not necessarily what's best for you. 🧠\n\nAsk yourself honestly:\n• Are you missing THEM, or are you missing the idea of having someone?\n• If a friend described your relationship to you, what advice would you give them?\n• What would need to be fundamentally different for it to work?\n\nSometimes the bravest thing is to love someone from a distance and love yourself up close.";
  }

  // Anger
  if (lower.includes("angry") || lower.includes("hate") || lower.includes("furious") || lower.includes("mad at")) {
    return "Anger is actually a healthy part of healing — it means you're recognizing your worth and what you deserved. 🔥\n\nThe key is channeling it constructively:\n• Write an unsent letter expressing everything\n• Do an intense workout\n• Scream into a pillow (seriously, it works)\n• Channel it into a creative project\n\nYour anger is telling you: 'I deserved better.' Listen to that message, then let the anger pass through you rather than living inside you.";
  }

  // Loneliness
  if (lower.includes("lonely") || lower.includes("alone") || lower.includes("no one")) {
    return "Loneliness after a breakup can feel like a physical ache, and I want you to know that feeling is temporary. 🤗\n\nBeing alone and being lonely are different things. Right now, you're learning to be your own companion — and that's one of the most valuable skills you can develop.\n\nTry this tonight:\n• Call or text one person you care about\n• Do something you genuinely enjoy, just for you\n• Remember: you were a complete person before this relationship, and you still are.\n\nWho in your life makes you feel seen and valued?";
  }

  // Not good enough
  if (lower.includes("not good enough") || lower.includes("worthless") || lower.includes("unlovable") || lower.includes("what's wrong with me")) {
    return "Let me be very clear: the end of a relationship does not define your worth. Full stop. 💎\n\nBreakups can activate our deepest insecurities, but compatibility issues are not character flaws. You are not \"not good enough\" — you were not the right fit for each other, and that's a completely different thing.\n\nI want you to try something: Write down 5 qualities you genuinely like about yourself. Not what others think — what YOU value. Can you share those with me?";
  }

  // Can't eat/sleep
  if (lower.includes("can't sleep") || lower.includes("can't eat") || lower.includes("not eating") || lower.includes("insomnia")) {
    return "Your body is processing the grief along with your mind, and disrupted sleep and appetite are very common right now. 😴\n\nSome gentle suggestions:\n• For sleep: Try the 4-7-8 breathing technique. Inhale 4 sec, hold 7 sec, exhale 8 sec.\n• For appetite: Start with small, nourishing snacks — don't force full meals\n• Avoid caffeine after 2pm and screens 1 hour before bed\n• Consider a calming bedtime ritual: warm tea, gentle music, journaling\n\nIf this persists for more than 2 weeks, please consider reaching out to a healthcare professional. Your physical health matters too. 💛";
  }

  // Social media stalking
  if (lower.includes("stalk") || lower.includes("social media") || lower.includes("instagram") || lower.includes("checking their")) {
    return "Social media stalking is the modern breakup trap — it gives you a hit of information that feels satisfying but actually sets your healing back. 📱\n\nEvery time you check their profile, your brain gets a small dopamine spike followed by a crash. It's literally keeping you addicted to the pain.\n\nMy recommendation:\n1. Mute or unfollow them (you don't have to block)\n2. Set app time limits on your phone\n3. When you feel the urge, text a friend instead\n4. Remember: their social media is their highlight reel, not their reality\n\nCan you commit to a 48-hour social media break from their profiles?";
  }

  // Moving on / new relationship
  if (lower.includes("move on") || lower.includes("new relationship") || lower.includes("dating again") || lower.includes("ready to date")) {
    return "The question of \"when to move on\" doesn't have a universal answer — it's deeply personal. 🌱\n\nSome signs you might be ready:\n• You can think about your ex without intense emotion\n• You're excited about YOUR life, not just escaping loneliness\n• You've reflected on what you want and don't want\n• You feel whole on your own\n\nThere's no rush. Jumping into something new to avoid grief often creates more pain. The healthiest new relationship starts when you're choosing someone, not running from being alone.\n\nWhat does your gut tell you right now?";
  }

  // Default empathetic responses based on detected emotion
  if (lower.includes("sad") || lower.includes("crying") || lower.includes("tears")) {
    return "Tears are your body's way of releasing pain. Let them flow — you're not breaking down, you're breaking through. 💧\n\nEvery cry session is actually your nervous system processing and healing. It might not feel like progress, but it absolutely is.\n\nWhat specifically triggered these feelings today? Sometimes naming the trigger helps us understand the wound beneath it.";
  }

  if (lower.includes("thank") || lower.includes("helpful") || lower.includes("feel better")) {
    return "I'm so glad I could help, even a little. 💛 Remember, healing isn't linear — you'll have good days and hard days, and both are part of the journey.\n\nI'm always here whenever you need to talk, vent, or just sit in comfortable silence (well, comfortable text). What else is on your mind?";
  }

  // General supportive response
  const responses = [
    "Thank you for sharing that with me. It takes courage to be honest about how you're feeling. 💛\n\nCan you tell me more about what's going on? The more you express, the lighter it becomes.",
    "I hear you, and what you're feeling makes complete sense given what you've been through.\n\nLet me ask you this: if your best friend came to you with the exact same situation, what would you tell them? Sometimes we need to give ourselves the same compassion we'd give others.",
    "That's a lot to carry, and I want you to know you don't have to carry it alone. 🤗\n\nLet's break this down: what feels like the heaviest thing right now? Sometimes tackling one piece at a time makes the whole picture less overwhelming.",
    "Your feelings are completely valid. There's no \"right\" way to handle a breakup — there's only YOUR way.\n\nWhat has helped you feel even slightly better recently? Even tiny things count — a good song, a warm shower, a friend's text.",
  ];

  return responses[contextLen % responses.length];
}

export function getHealingLevel(xp: number): { level: number; name: string; nextLevelXp: number; progress: number } {
  const levels = [
    { threshold: 0, name: "Heartbroken" },
    { threshold: 100, name: "Surviving" },
    { threshold: 300, name: "Recovering" },
    { threshold: 600, name: "Growing" },
    { threshold: 1000, name: "Thriving" },
  ];

  let currentLevel = 1;
  let currentName = "Heartbroken";
  let nextThreshold = 100;

  for (let i = levels.length - 1; i >= 0; i--) {
    if (xp >= levels[i].threshold) {
      currentLevel = i + 1;
      currentName = levels[i].name;
      nextThreshold = i < levels.length - 1 ? levels[i + 1].threshold : levels[i].threshold + 500;
      break;
    }
  }

  const prevThreshold = levels[currentLevel - 1]?.threshold || 0;
  const progress = Math.min(100, Math.round(((xp - prevThreshold) / (nextThreshold - prevThreshold)) * 100));

  return { level: currentLevel, name: currentName, nextLevelXp: nextThreshold, progress };
}

export function generateJournalSummary(entries: string[]): string {
  if (entries.length === 0) return "Start journaling to see your emotional journey unfold.";

  const allText = entries.join(" ");
  const negCount = countWordMatches(allText, NEGATIVE_WORDS);
  const posCount = countWordMatches(allText, POSITIVE_WORDS);

  if (entries.length < 3) {
    return "You're just beginning your journaling journey. Keep writing — patterns and insights will emerge as you build consistency. Every entry is a step forward. 📝";
  }

  if (posCount > negCount) {
    return `Across your ${entries.length} entries, there's a beautiful upward trend. Your language is becoming more positive and forward-looking. The healing is working, even when you can't see it. Keep going — you're proof that time and intention heal. 🌟`;
  } else if (negCount > posCount * 2) {
    return `Your ${entries.length} entries show you're still in the thick of processing some deep emotions. That's okay — healing isn't linear. The fact that you're writing means you're not running from the pain, and that takes real courage. Consider trying some gratitude prompts in your next entry. 💛`;
  } else {
    return `Your ${entries.length} journal entries show a mix of emotions, which is completely normal for where you are. You're processing, reflecting, and growing — all at once. The balance between difficult and hopeful feelings shows emotional maturity. Keep writing. 📖`;
  }
}
