import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chatMessages, userProgress } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { generateTherapistResponse } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { userId, message } = await req.json();
    if (!userId || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Save user message
    await db.insert(chatMessages).values({ userId, role: "user", content: message });

    // Get chat history
    const history = await db
      .select({ role: chatMessages.role, content: chatMessages.content })
      .from(chatMessages)
      .where(eq(chatMessages.userId, userId))
      .orderBy(asc(chatMessages.createdAt))
      .limit(20);

    // Generate AI response
    const response = generateTherapistResponse(message, history);

    // Save AI response
    await db.insert(chatMessages).values({ userId, role: "assistant", content: response });

    // Grant XP
    const progress = await db.select().from(userProgress).where(eq(userProgress.userId, userId)).limit(1);
    if (progress.length > 0) {
      const newXp = progress[0].xp + 5;
      const newLevel = newXp >= 1000 ? 5 : newXp >= 600 ? 4 : newXp >= 300 ? 3 : newXp >= 100 ? 2 : 1;
      await db.update(userProgress).set({ xp: newXp, level: newLevel, updatedAt: new Date() }).where(eq(userProgress.userId, userId));
    }

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Chat failed" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const userId = req.nextUrl.searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 });

    const messages = await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.userId, userId))
      .orderBy(asc(chatMessages.createdAt))
      .limit(100);

    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Chat GET error:", error);
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}
