import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users, userProgress } from "@/db/schema";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json();

    if (userId) {
      const existing = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      if (existing.length > 0) {
        const progress = await db.select().from(userProgress).where(eq(userProgress.userId, userId)).limit(1);
        return NextResponse.json({ userId, progress: progress[0] || null });
      }
    }

    const newId = uuidv4();
    await db.insert(users).values({ id: newId });
    await db.insert(userProgress).values({ userId: newId, xp: 0, level: 1, recoveryScore: 0, daysSinceBreakup: 0 });
    const progress = await db.select().from(userProgress).where(eq(userProgress.userId, newId)).limit(1);

    return NextResponse.json({ userId: newId, progress: progress[0] || null });
  } catch (error) {
    console.error("User API error:", error);
    return NextResponse.json({ error: "Failed to create/fetch user" }, { status: 500 });
  }
}
