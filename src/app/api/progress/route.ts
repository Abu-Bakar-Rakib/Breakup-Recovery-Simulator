import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { userProgress, moodEntries, journalEntries, breakupStories } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { getHealingLevel } from "@/lib/ai-engine";

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const progress = await db.select().from(userProgress).where(eq(userProgress.userId, userId)).limit(1);
    if (progress.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const p = progress[0];
    const healingLevel = getHealingLevel(p.xp);

    const recentMoods = await db
      .select()
      .from(moodEntries)
      .where(eq(moodEntries.userId, userId))
      .orderBy(desc(moodEntries.createdAt))
      .limit(7);

    const journalCount = await db
      .select()
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId));

    const stories = await db
      .select()
      .from(breakupStories)
      .where(eq(breakupStories.userId, userId))
      .orderBy(desc(breakupStories.createdAt))
      .limit(1);

    return NextResponse.json({
      progress: p,
      healingLevel,
      recentMoods: recentMoods.reverse(),
      journalCount: journalCount.length,
      latestAnalysis: stories[0]?.analysis || null,
      latestRedFlags: stories[0]?.redFlags || null,
      latestTimeline: stories[0]?.timeline || null,
      latestRecoveryPlan: stories[0]?.recoveryPlan || null,
    });
  } catch (error) {
    console.error("Progress API error:", error);
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
  }
}
