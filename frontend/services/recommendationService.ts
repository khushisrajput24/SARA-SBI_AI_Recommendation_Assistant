import { fetchRecommendations } from "@/lib/api";

export const recommendationService = {

    async getRecommendations() {

        const customerId = Number(
            localStorage.getItem("customerId")
        );

        return await fetchRecommendations(customerId);

    }

};