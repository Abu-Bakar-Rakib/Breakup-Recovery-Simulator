import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { journalEntries, userProgress } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { generateJournalSummary } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { userId, title, content } = await req.json();
    if (!userId || !title || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Get existing entries for AI summary
    const existingEntries = await db
      .select({ content: journalEntries.content })
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId))
      .orderBy(desc(journalEntries.createdAt))
      .limit(10);

    const allContent = [...existingEntries.map((e) => e.content), content];
    const aiSummary = generateJournalSummary(allContent);

    await db.insert(journalEntries).values({ userId, title, content, aiSummary });

    // Grant XP for journaling
    const progress = await db.select().from(userProgress).where(eq(userProgress.userId, userId)).limit(1);
    if (progress.length > 0) {
      const newXp = progress[0].xp + 25;
      const newLevel = newXp >= 1000 ? 5 : newXp >= 600 ? 4 : newXp >= 300 ? 3 : newXp >= 100 ? 2 : 1;
      await db.update(userProgress).set({ xp: newXp, level: newLevel, updatedAt: new Date() }).where(eq(userProgress.userId, userId));
    }

    return NextResponse.json({ success: true, aiSummary });
  } catch (error) {
    console.error("Journal API error:", error);
    return NextResponse.json({ error: "Failed to save journal" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const entries = await db
      .select()
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId))
      .orderBy(desc(journalEntries.createdAt))
      .limit(50);

    return NextResponse.json({ entries });
  } catch (error) {
    console.error("Journal GET error:", error);
    return NextResponse.json({ error: "Failed to fetch journals" }, { status: 500 });
  }
}
