import {
  EventPrediction,
  GoalDetection,
  ProductDetail,
  Recommendation,
  Scenario,
  User,
} from "./types";

export const mockUser: User = {
  id: "1",
  customerId: "SBI-3897-2241",
  name: "Rohan Sharma",
  branch: "Mumbai Andheri (E)",
  occupation: "Software Engineer",
  financialHealth: 78,
  income: 185000,
  savings: 482000,
  fd: 350000,
  sip: 18000,
  cardOutstanding: 32100,
  creditScore: 762,
  vintageYears: 4,
};

export const eventPredictions: EventPrediction[] = [
  {
    id: "marriage",
    title: "Marriage",
    confidence: 86,
    timelineMonths: 12,
    model: "TFT + LSTM",
    signals: [
      "High jewellery spending",
      "Travel bookings increased",
      "Venue-related transactions",
    ],
  },
  {
    id: "home",
    title: "Home Purchase",
    confidence: 72,
    timelineMonths: 24,
    model: "TFT",
    signals: [
      "Property registration fees",
      "Savings growth pattern",
      "Real estate portal visits",
    ],
  },
  {
    id: "education",
    title: "Higher Education",
    confidence: 45,
    timelineMonths: 18,
    model: "CatBoost",
    signals: [
      "Exam fees",
      "Education related payments",
    ],
  },
  {
    id: "vehicle",
    title: "Vehicle Purchase",
    confidence: 38,
    timelineMonths: 36,
    model: "XGBoost",
    signals: ["Car searches", "Dealer visits"],
  },
  {
    id: "retirement",
    title: "Retirement",
    confidence: 15,
    timelineMonths: 240,
    model: "Random Forest",
    signals: ["NPS activity"],
  },
];

export const goals: GoalDetection[] = [
  {
    id: "buy-home",
    goal: "Buy Home",
    confidence: 82,
    indicators: [
      "Savings growth +18%",
      "Reduced discretionary spending",
      "Property-related transactions",
      "Real estate activity",
    ],
  },
  {
    id: "travel",
    goal: "Foreign Travel",
    confidence: 68,
    indicators: [
      "Travel booking pattern",
      "Passport transaction",
      "Forex purchase",
    ],
  },
  {
    id: "retirement",
    goal: "Retirement",
    confidence: 55,
    indicators: [
      "SIP contributions",
      "NPS enquiries",
      "Investment consistency",
    ],
  },
  {
    id: "education",
    goal: "Child Education",
    confidence: 35,
    indicators: [
      "Education payments",
      "Savings account growth",
    ],
  },
];

export const recommendations: Recommendation[] = [
  {
    id: "home-loan",
    name: "SBI Home Loan",
    category: "Loan",
    aiMatch: 92,
    description: "82% home-purchase goal within 24 months",
    route: "/dashboard/recommendations/home-loan",
  },
  {
    id: "maxgain",
    name: "SBI MaxGain",
    category: "Loan",
    aiMatch: 88,
    description: "Optimizes EMI vs parked savings",
    route: "/dashboard/recommendations/maxgain",
  },
  {
    id: "marriage-plan",
    name: "SBI Marriage Savings Plan",
    category: "Investment",
    aiMatch: 81,
    description: "Marriage signals detected",
    route: "/dashboard/recommendations/marriage-plan",
  },
  {
    id: "gold-loan",
    name: "SBI Gold Loan",
    category: "Loan",
    aiMatch: 74,
    description: "High jewellery spend detected",
    route: "/dashboard/recommendations/gold-loan",
  },
  {
    id: "sip",
    name: "SBI SIP Equity Hybrid",
    category: "Investment",
    aiMatch: 79,
    description: "Long-term wealth growth",
    route: "/dashboard/recommendations/sip",
  },
];

export const productDetails: Record<string, ProductDetail> = {
  "home-loan": {
    id: "home-loan",
    name: "SBI Home Loan",
    category: "Loan",
    aiMatch: 92,
    amount: 6000000,
    rate: 8.5,
    tenure: 20,
    emi: 52100,
    minIncome: 50000,
    minCreditScore: 720,
    totalPayable: "₹1.25 Cr",
    totalInterest: "₹64.97L",
    benefits: [
      "No prepayment charges",
      "Top-up loan facility",
      "Tax benefits",
    ],
  },

  maxgain: {
    id: "maxgain",
    name: "SBI MaxGain",
    category: "Loan",
    aiMatch: 88,
    amount: 5500000,
    rate: 8.75,
    tenure: 20,
    emi: 48600,
    minIncome: 60000,
    minCreditScore: 730,
    totalPayable: "₹1.17 Cr",
    totalInterest: "₹61.65L",
    benefits: [
      "Overdraft facility",
      "Interest on net outstanding",
      "Save interest",
    ],
  },

  "gold-loan": {
    id: "gold-loan",
    name: "SBI Gold Loan",
    category: "Loan",
    aiMatch: 74,
    amount: 500000,
    rate: 9,
    tenure: 3,
    emi: 15900,
    minIncome: 25000,
    minCreditScore: 650,
    totalPayable: "₹5.72L",
    totalInterest: "₹72.4k",
    benefits: [
      "Quick disbursal",
      "No income proof",
      "75% gold value",
    ],
  },
};

export const scenarios: Scenario[] = [
  {
    id: "A",
    title: "Current Lifestyle",
    description: "Continue current pattern",
    homePurchaseYear: 2032,
    retirementCorpus: "₹3.8 Cr",
    passiveIncome: "₹1.5L",
    riskLevel: "Moderate",
    netWorth2035: "₹2.3 Cr",
  },
  {
    id: "B",
    title: "Increase SIP ₹2000/mo",
    description: "Increase monthly SIP",
    homePurchaseYear: 2030,
    retirementCorpus: "₹5.4 Cr",
    passiveIncome: "₹2.1L",
    riskLevel: "Low-Moderate",
    netWorth2035: "₹3.4 Cr",
  },
  {
    id: "C",
    title: "Take Car Loan",
    description: "₹8L car loan",
    homePurchaseYear: 2034,
    retirementCorpus: "₹3.1 Cr",
    passiveIncome: "₹1.2L",
    riskLevel: "High",
    netWorth2035: "₹1.9 Cr",
  },
];