import {
  eventPredictions,
  goals,
  mockUser,
  productDetails,
  recommendations,
  scenarios,
} from "./mockData";

const delay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function getUser() {
  await delay(300);
  return mockUser;
}

export async function getEvents() {
  await delay(300);
  return eventPredictions;
}

export async function getGoals() {
  await delay(300);
  return goals;
}

export async function getRecommendations() {
  await delay(300);
  return recommendations;
}

export async function getProduct(id: string) {
  await delay(300);
  return productDetails[id];
}

export async function getScenarios() {
  await delay(300);
  return scenarios;
}