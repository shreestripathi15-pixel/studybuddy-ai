import { describe, it, expect } from "vitest";
import { validateNotes, MIN_WORDS, MAX_CHARS } from "@/lib/validation";

describe("validateNotes", () => {
  it("rejects empty input", () => {
    const result = validateNotes("   ");
    expect(result.valid).toBe(false);
    expect(result.message).toMatch(/paste some notes/i);
  });

  it("rejects notes shorter than the minimum word count", () => {
    const result = validateNotes("too short");
    expect(result.valid).toBe(false);
    expect(result.message).toMatch(/more detail/i);
  });

  it("accepts notes with enough words", () => {
    const notes = Array(MIN_WORDS + 5).fill("word").join(" ");
    const result = validateNotes(notes);
    expect(result.valid).toBe(true);
    expect(result.message).toBeUndefined();
  });

  it("rejects notes longer than the max character limit", () => {
  const notes = Array(3000).fill("word").join(" ");
    const result = validateNotes(notes);
    expect(result.valid).toBe(false);
    expect(result.message).toMatch(/too long/i);
  });

  it("trims whitespace before validating", () => {
    const notes = `   ${Array(MIN_WORDS + 1).fill("word").join(" ")}   `;
    const result = validateNotes(notes);
    expect(result.valid).toBe(true);
  });
});
