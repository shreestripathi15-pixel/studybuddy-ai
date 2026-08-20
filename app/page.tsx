"use client";

import { useState } from "react";
import NotesInput from "@/components/NotesInput";
import SummaryCard from "@/components/SummaryCard";
import QuizCard from "@/components/QuizCard";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import { validateNotes } from "@/lib/validation";
import type { QuizQuestion } from "@/lib/types";

type LoadingKind = "summary" | "quiz" | null;

export default function HomePage() {
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [loading, setLoading] = useState<LoadingKind>(null);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [quizError, setQuizError] = useState<string | null>(null);

  async function handleSummarize() {
    const validation = validateNotes(notes);
    if (!validation.valid) {
      setSummaryError(validation.message ?? "Invalid input.");
      return;
    }
    setSummaryError(null);
    setLoading("summary");
    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to summarize.");
      setSummary(data.summary);
    } catch (err) {
      setSummaryError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(null);
    }
  }

  async function handleQuiz() {
    const validation = validateNotes(notes);
    if (!validation.valid) {
      setQuizError(validation.message ?? "Invalid input.");
      return;
    }
    setQuizError(null);
    setLoading("quiz");
    try {
      const res = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate quiz.");
      setQuestions(data.questions);
    } catch (err) {
      setQuizError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(null);
    }
  }

  const isBusy = loading !== null;

  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          StudyBuddy AI
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Paste your study notes. Get a clean summary and a quick quiz to test
          yourself — powered by Claude.
        </p>
      </header>

      <div className="space-y-6">
        <NotesInput value={notes} onChange={setNotes} disabled={isBusy} />

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSummarize}
            disabled={isBusy}
            className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading === "summary" ? "Summarizing..." : "Summarize notes"}
          </button>
          <button
            type="button"
            onClick={handleQuiz}
            disabled={isBusy}
            className="rounded-md border border-brand-600 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading === "quiz" ? "Generating quiz..." : "Generate quiz"}
          </button>
        </div>

        {loading === "summary" && <LoadingState label="Summarizing your notes..." />}
        {summaryError && (
          <ErrorState message={summaryError} onRetry={handleSummarize} />
        )}
        {summary && !loading && <SummaryCard summary={summary} />}

        {loading === "quiz" && <LoadingState label="Building your quiz..." />}
        {quizError && <ErrorState message={quizError} onRetry={handleQuiz} />}
        {questions && questions.length > 0 && !loading && (
          <QuizCard questions={questions} />
        )}
      </div>
    </main>
  );
}
