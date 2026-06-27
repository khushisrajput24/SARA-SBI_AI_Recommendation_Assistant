// =======================================================
// USER
// =======================================================

export interface UserProfile {
  customerId: string;
  customerName: string;
  accountNumber: string;
  mpinVerified: boolean;
}

// =======================================================
// GOAL PREDICTION (Agent 4)
// =======================================================

export interface GoalPrediction {
  goal: string;
  confidence: number;
}

// =======================================================
// EVENT PREDICTION (Agent 1)
// =======================================================

export interface BehaviourSignals {
  savings_growth: number;
  spending_reduction: number;
  salary_stability: number;
  investment_growth: number;
  property_interest: number;
  loan_eligibility: number;
}

export interface RecommendedProduct {
  id: string;
  name: string;
  score: number;
}

export interface EventPrediction {
  id: string;

  title: string;

  confidence: number;

  timeline_months: number;

  priority: "High" | "Medium" | "Low";

  explanation: string;

  behaviour_signals: BehaviourSignals;

  recommended_products: RecommendedProduct[];
}

// =======================================================
// OVERVIEW CHARTS
// =======================================================

export interface SpendingTrend {
  month: string;
  amount: number;
}

export interface CategoryDistribution {
  category: string;
  amount: number;
}

// =======================================================
// OVERVIEW RESPONSE
// =======================================================

export interface PredictionResponse {

  customerId: string;

  events: EventPrediction[];

  spendingTrend: SpendingTrend[];

  categoryDistribution: CategoryDistribution[];

}

// =======================================================
// AGENT 2 - RECOMMENDATION AGENT
// =======================================================

export interface RecommendationReason {

    feature: string;

    value: string;

}

export interface ProductDetails {

    loan_amount:number;

    interest_rate:number;

    tenure:number;

    processing_fee:number;

    minimum_income:number;

    minimum_cibil:number;

    eligibility:string[];

    documents:string[];

    features:string[];

    benefits:string[];

    actions:string[];

}

export interface AffordabilityAnalysis {

    emi: number;

    emi_ratio: string;

    safe_emi_limit: number;

    headroom: number;

    card_utilisation: string;

    total_payable: number;

    total_interest: number;

    minimum_income_required: number;

}

export interface RecommendationProduct {

    id: string;

    recommended_product: string;

    category: string;

    subtitle: string;

    confidence: number;

    loan_suitability_score: number;

    reasons: RecommendationReason[];

    product_details: ProductDetails;

    affordability_analysis: AffordabilityAnalysis;

    recommended_actions: string[];

}

export interface RecommendationResponse {

    customerId: string;

    recommendations: RecommendationProduct[];

}
// =======================================================
// FUTURE ENGINE (AGENT 6)
// =======================================================

export interface TimelineEvent {

    id: string;

    title: string;

    type: "event" | "risk" | "opportunity";

    description: string;

    probability: number;

    impact: number;

}

export interface FutureYearData {

    year: number;

    projected_networth: number;

    likely_events: string[];

    risks: string[];

    opportunities: string[];

}

export interface FutureProjection {

    year: number;

    value: number;

}

export interface FutureEngineResponse {

    currentYear: number;

    selectedYear: number;

    projections: FutureProjection[];

    summary: FutureYearData;

    timeline: TimelineEvent[];

}

// =======================================================
// AI ADVISOR
// =======================================================

export interface AdvisorMessage {

  id: string;

  role: "user" | "assistant";

  content: string;

  timestamp: string;

}
