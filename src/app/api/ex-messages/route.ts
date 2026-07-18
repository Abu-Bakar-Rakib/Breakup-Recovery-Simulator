import { NextRequest, NextResponse } from "next/server";
import { generateExMessages } from "@/lib/ai-engine";

export async function POST(req: NextRequest) {
  try {
    const { exPersonality, breakupReason } = await req.json();
    if (!exPersonality || !breakupReason) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const messages = generateExMessages(exPersonality, breakupReason);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Ex messages error:", error);
    return NextResponse.json({ error: "Failed to generate messages" }, { status: 500 });
  }
}
