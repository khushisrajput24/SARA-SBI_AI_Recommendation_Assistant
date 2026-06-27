"use client";

import { create } from "zustand";

import {

RecommendationResponse,

RecommendationProduct,

} from "@/lib/types";

interface RecommendationStore{

recommendations:RecommendationResponse|null;

selectedProduct:RecommendationProduct|null;

loading:boolean;

error:string|null;

setRecommendations:(

data:RecommendationResponse

)=>void;

selectProduct:(

product:RecommendationProduct|null

)=>void;

setLoading:(

loading:boolean

)=>void;

setError:(

error:string|null

)=>void;

}

export const useRecommendationStore = create<RecommendationStore>((set) => ({

    recommendations: null,

    selectedProduct: null,

    loading: false,

    error: null,

    setRecommendations: (data) =>
        set({
            recommendations: data,
            selectedProduct:
                data.recommendations.length > 0
                    ? data.recommendations[0]
                    : null,
        }),

    selectProduct: (product) =>
        set({
            selectedProduct: product,
        }),

    setLoading: (loading) =>
        set({
            loading,
        }),

    setError: (error) =>
        set({
            error,
        }),

}));