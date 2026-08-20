interface SummaryCardProps {
  summary: string;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
    >
      <h2 id="summary-heading" className="text-lg font-semibold text-gray-900 mb-3">
        Summary
      </h2>
      <div className="prose prose-sm max-w-none whitespace-pre-wrap text-gray-700">
        {summary}
      </div>
    </section>
  );
}
