import { fetchPrediction } from "@/lib/api";

export const eventPredictionService = {

    async predict() {

        const customerId = Number(
            localStorage.getItem("customerId")
        );

        return await fetchPrediction(customerId);

    }

};