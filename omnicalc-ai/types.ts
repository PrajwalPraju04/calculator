
export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface AIResponse {
  answer: string;
  steps: string[];
  explanation: string;
}
