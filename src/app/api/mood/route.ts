import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { moodEntries, userProgress } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { userId, mood, note } = await req.json();
    if (!userId || !mood) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await db.insert(moodEntries).values({ userId, mood, note: note || null });

    // Grant XP for mood tracking
    const progress = await db.select().from(userProgress).where(eq(userProgress.userId, userId)).limit(1);
    if (progress.length > 0) {
      const newXp = progress[0].xp + 10;
      const newLevel = newXp >= 1000 ? 5 : newXp >= 600 ? 4 : newXp >= 300 ? 3 : newXp >= 100 ? 2 : 1;
      await db.update(userProgress).set({ xp: newXp, level: newLevel, updatedAt: new Date() }).where(eq(userProgress.userId, userId));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Mood API error:", error);
    return NextResponse.json({ error: "Failed to save mood" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const entries = await db
      .select()
      .from(moodEntries)
      .where(eq(moodEntries.userId, userId))
      .orderBy(desc(moodEntries.createdAt))
      .limit(90);

    return NextResponse.json({ entries });
  } catch (error) {
    console.error("Mood GET error:", error);
    return NextResponse.json({ error: "Failed to fetch moods" }, { status: 500 });
  }
}
