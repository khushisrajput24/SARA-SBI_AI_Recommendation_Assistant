import { PredictionResponse, RecommendationResponse } from "./types";

const API = "http://127.0.0.1:8000";

export async function fetchPrediction(
    customerId: number
): Promise<PredictionResponse> {
    const response = await fetch(
        `${API}/event-prediction`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                customerId
            }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch prediction");
    }

    return response.json();
}

export async function fetchRecommendations(
    customerId: number
): Promise<RecommendationResponse> {
    const response = await fetch(
        `${API}/recommendations`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customerId
            })
        }
    );

    if (!response.ok) {
        throw new Error("Unable to fetch recommendations");
    }

    return response.json();
}
