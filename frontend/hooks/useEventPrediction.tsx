"use client";

import { useEffect } from "react";

import { EventPredictionAgent } from "@/agents/EventPredictionAgent";
import { usePredictionStore } from "@/store/predictionStore";

export default function useEventPrediction() {

    const prediction = usePredictionStore(
        (state) => state.prediction
    );

    const loading = usePredictionStore(
        (state) => state.loading
    );

    const error = usePredictionStore(
        (state) => state.error
    );

    useEffect(() => {

        EventPredictionAgent.execute();

    }, []);

    return {

        prediction,

        loading,

        error,

    };

}