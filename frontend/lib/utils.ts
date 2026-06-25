export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getConfidenceLevel = (score: number) => {
  if (score >= 80) return "High";
  if (score >= 50) return "Moderate";
  return "Low";
};

export const getConfidenceColor = (score: number) => {
  if (score >= 80) return "text-green-500";
  if (score >= 50) return "text-yellow-500";
  return "text-red-500";
};