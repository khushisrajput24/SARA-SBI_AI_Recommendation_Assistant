export type ConfidenceLevel = "High" | "Moderate" | "Low";

export interface User {
  id: string;
  customerId: string;
  name: string;
  branch: string;
  occupation: string;
  financialHealth: number;
  income: number;
  savings: number;
  fd: number;
  sip: number;
  cardOutstanding: number;
  creditScore: number;
  vintageYears: number;
}

export interface EventPrediction {
  id: string;
  title: string;
  confidence: number;
  timelineMonths: number;
  model: string;
  signals: string[];
}

export interface GoalDetection {
  id: string;
  goal: string;
  confidence: number;
  indicators: string[];
}

export interface Recommendation {
  id: string;
  name: string;
  category: string;
  aiMatch: number;
  description: string;
  route: string;
}

export interface ProductDetail {
  id: string;
  name: string;
  category: string;
  aiMatch: number;
  amount: number;
  rate: number;
  tenure: number;
  emi: number;
  minIncome: number;
  minCreditScore: number;
  totalPayable: string;
  totalInterest: string;
  benefits: string[];
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  homePurchaseYear: number;
  retirementCorpus: string;
  passiveIncome: string;
  riskLevel: string;
  netWorth2035: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}