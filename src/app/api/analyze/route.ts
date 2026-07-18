import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { breakupStories, userProgress } from "@/db/schema";
import { eq } from "drizzle-orm";
import {
  analyzeEmotions,
  detectRedFlags,
  generateRecoveryPlan,
  generateTimeline,
  generateFutureSelf,
} from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { userId, relationshipDuration, initiator, timeSinceBreakup, story } = await req.json();

    if (!userId || !story) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const analysis = analyzeEmotions(story, initiator, timeSinceBreakup, relationshipDuration);
    const redFlags = detectRedFlags(story);
    const recoveryPlan = generateRecoveryPlan(analysis);
    const timeline = generateTimeline(analysis, timeSinceBreakup);
    const futureSelf = generateFutureSelf(analysis, story);

    await db.insert(breakupStories).values({
      userId,
      relationshipDuration,
      initiator,
      timeSinceBreakup,
      story,
      analysis: JSON.parse(JSON.stringify(analysis)),
      recoveryPlan: JSON.parse(JSON.stringify(recoveryPlan)),
      redFlags: JSON.parse(JSON.stringify(redFlags)),
      timeline: JSON.parse(JSON.stringify(timeline)),
    });

    // Update user progress
    await db
      .update(userProgress)
      .set({
        recoveryScore: analysis.recoveryScore.overall,
        hasAnalysis: true,
        xp: 50,
        updatedAt: new Date(),
      })
      .where(eq(userProgress.userId, userId));

    return NextResponse.json({
      analysis,
      redFlags,
      recoveryPlan,
      timeline,
      futureSelf,
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 });
  }
}
