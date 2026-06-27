"use client";

import { useEffect } from "react";

import { RecommendationAgent } from "@/agents/RecommendationAgent";

import { useRecommendationStore } from "@/store/recommendationStore";

export function useRecommendations(){

    const{

        recommendations,

        selectedProduct,

        loading,

        error,

        selectProduct

    }=useRecommendationStore();

    useEffect(()=>{

        if(!recommendations){

            RecommendationAgent.initialize();

        }

    },[]);

    return{

        recommendations,

        selectedProduct,

        loading,

        error,

        selectProduct

    };

}