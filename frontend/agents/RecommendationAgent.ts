"use client";

import { recommendationService } from "@/services/recommendationService";

import { useRecommendationStore } from "@/store/recommendationStore";

export class RecommendationAgent{

    static async initialize(){

        const store=

        useRecommendationStore.getState();

        try{

            store.setLoading(true);

            const data=

            await recommendationService.getRecommendations();

            store.setRecommendations(data);

        }

        catch{

            store.setError(

                "Unable to fetch recommendations."

            );

        }

        finally{

            store.setLoading(false);

        }

    }

}