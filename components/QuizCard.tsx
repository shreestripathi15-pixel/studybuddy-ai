"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/types";

interface QuizCardProps {
  questions: QuizQuestion[];
}

export default function QuizCard({ questions }: QuizCardProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.reduce(
    (acc, q, i) => (answers[i] === q.correctIndex ? acc + 1 : acc),
    0
  );

  function selectAnswer(qIndex: number, optIndex: number) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optIndex }));
  }

  return (
    <section
      aria-labelledby="quiz-heading"
      className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 id="quiz-heading" className="text-lg font-semibold text-gray-900">
          Quick Quiz
        </h2>
        {submitted && (
          <span
            className="text-sm font-medium text-brand-700 bg-brand-50 px-3 py-1 rounded-full"
            role="status"
          >
            Score: {score}/{questions.length}
          </span>
        )}
      </div>

      <ol className="space-y-6">
        {questions.map((q, qIndex) => (
          <li key={qIndex}>
            <fieldset>
              <legend className="text-sm font-medium text-gray-900 mb-2">
                {qIndex + 1}. {q.question}
              </legend>
              <div className="space-y-2">
                {q.options.map((opt, optIndex) => {
                  const isSelected = answers[qIndex] === optIndex;
                  const isCorrect = submitted && optIndex === q.correctIndex;
                  const isWrongSelected =
                    submitted && isSelected && optIndex !== q.correctIndex;

                  return (
                    <label
                      key={optIndex}
                      className={`flex items-center gap-2 rounded-md border p-2 text-sm cursor-pointer transition-colors ${
                        isCorrect
                          ? "border-green-500 bg-green-50"
                          : isWrongSelected
                          ? "border-red-400 bg-red-50"
                          : isSelected
                          ? "border-brand-500 bg-brand-50"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${qIndex}`}
                        checked={isSelected}
                        disabled={submitted}
                        onChange={() => selectAnswer(qIndex, optIndex)}
                        className="h-4 w-4"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-2 text-xs text-gray-500">{q.explanation}</p>
              )}
            </fieldset>
          </li>
        ))}
      </ol>

      {!submitted ? (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length !== questions.length}
          className="mt-6 rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Submit answers
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setAnswers({});
            setSubmitted(false);
          }}
          className="mt-6 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Retry quiz
        </button>
      )}
    </section>
  );
}
