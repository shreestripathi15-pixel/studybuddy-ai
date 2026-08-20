import { NextRequest, NextResponse } from "next/server";
import { getClaudeClient, CLAUDE_MODEL } from "@/lib/claude";
import { validateNotes } from "@/lib/validation";
import type { QuizQuestion } from "@/lib/types";

const SYSTEM_PROMPT = `You are a quiz generator for a study app. Given study notes, create 4 multiple-choice questions that test understanding of the key concepts (not trivial recall of random phrases).

Respond ONLY with valid JSON, no markdown fences, no preamble, matching exactly this shape:
{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": 0,
      "explanation": "string, one sentence"
    }
  ]
}`;

function parseQuizJson(raw: string): QuizQuestion[] {
  const cleaned = raw.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed.questions)) {
    throw new Error("Malformed quiz shape");
  }
  return parsed.questions;
}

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
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: notes }],
    });

    const textBlock = message.content.find((c) => c.type === "text");
    const raw = textBlock && "text" in textBlock ? textBlock.text : "";

    let questions: QuizQuestion[];
    try {
      questions = parseQuizJson(raw);
    } catch (parseErr) {
      console.error("quiz parse error:", parseErr, raw);
      return NextResponse.json(
        { error: "The AI returned an unexpected format. Please try again." },
        { status: 502 }
      );
    }

    if (questions.length === 0) {
      return NextResponse.json(
        { error: "Couldn't generate quiz questions from these notes. Try adding more detail." },
        { status: 502 }
      );
    }

    return NextResponse.json({ questions });
  } catch (err) {
    console.error("quiz error:", err);
    return NextResponse.json(
      { error: "Something went wrong while generating the quiz. Please try again." },
      { status: 500 }
    );
  }
}
