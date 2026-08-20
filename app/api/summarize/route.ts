import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/claude";
import { validateNotes } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const notes: string = body?.notes ?? "";

    const validation = validateNotes(notes);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.message }, { status: 400 });
    }

    const client = getClaudeClient();

    const message = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 600,
      system:
        "You are a study assistant. Summarize the given notes into clear, concise bullet points a student can revise from quickly. Use plain language, keep it under 200 words, and preserve any important facts, numbers, or definitions. Return only the summary, no preamble.",
      messages: [{ role: "user", content: notes }],
    });

    const textBlock = message.content.find((c) => c.type === "text");
    const summary = textBlock && "text" in textBlock ? textBlock.text : "";

    if (!summary) {
      return NextResponse.json(
        { error: "The AI didn't return a summary. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ summary });
  } catch (err) {
    console.error("summarize error:", err);
    return NextResponse.json(
      { error: "Something went wrong while generating the summary. Please try again." },
      { status: 500 }
    );
  }
}
