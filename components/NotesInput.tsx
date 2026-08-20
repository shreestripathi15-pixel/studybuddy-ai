"use client";

interface NotesInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function NotesInput({ value, onChange, disabled }: NotesInputProps) {
  return (
    <div>
      <label
        htmlFor="notes"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Paste your study notes
      </label>
      <textarea
        id="notes"
        name="notes"
        rows={10}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste a chapter summary, lecture notes, or anything you want to revise..."
        className="w-full rounded-lg border border-gray-300 p-4 text-sm leading-relaxed shadow-sm focus:border-brand-500 focus:ring-brand-500 disabled:bg-gray-100 disabled:text-gray-400"
        aria-describedby="notes-hint"
      />
      <p id="notes-hint" className="mt-1 text-xs text-gray-500">
        Works best with 30+ words of real content.
      </p>
    </div>
  );
}
