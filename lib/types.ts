export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SummaryResponse {
  summary: string;
}

export interface QuizResponse {
  questions: QuizQuestion[];
}

export interface ApiErrorResponse {
  error: string;
}
