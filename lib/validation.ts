export const MIN_WORDS = 30;
export const MAX_CHARS = 12000;

export interface ValidationResult {
  valid: boolean;
  message?: string;
}

/**
 * Validates raw notes text before sending to the AI.
 * Kept as a pure function so it's easy to unit test.
 */
export function validateNotes(notes: string): ValidationResult {
  const trimmed = notes.trim();

  if (trimmed.length === 0) {
    return { valid: false, message: "Please paste some notes first." };
  }

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  if (wordCount < MIN_WORDS) {
    return {
      valid: false,
      message: `Add a bit more detail — at least ${MIN_WORDS} words works best (you have ${wordCount}).`,
    };
  }

  if (trimmed.length > MAX_CHARS) {
    return {
      valid: false,
      message: `Notes are too long. Please keep it under ${MAX_CHARS.toLocaleString()} characters.`,
    };
  }

  return { valid: true };
}
