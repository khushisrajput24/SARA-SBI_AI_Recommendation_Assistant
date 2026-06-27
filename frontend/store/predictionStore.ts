"use client";

import { create } from "zustand";

import {
  PredictionResponse,
  EventPrediction,
} from "@/lib/types";

interface PredictionStore {
  prediction: PredictionResponse | null;

  selectedEvent: EventPrediction | null;

  loading: boolean;

  error: string | null;

  setPrediction: (
    prediction: PredictionResponse
  ) => void;

  selectEvent: (
    event: EventPrediction
  ) => void;

  clearSelection: () => void;

  clearPrediction: () => void;

  setLoading: (
    loading: boolean
  ) => void;

  setError: (
    error: string | null
  ) => void;
}

export const usePredictionStore =
  create<PredictionStore>((set) => ({

    prediction: null,

    selectedEvent: null,

    loading: false,

    error: null,

    setPrediction: (prediction) =>
      set({
        prediction,
        selectedEvent:
          prediction.events.length > 0
            ? prediction.events[0]
            : null,
        error: null,
      }),

    selectEvent: (event) =>
      set({
        selectedEvent: event,
      }),

    clearSelection: () =>
      set({
        selectedEvent: null,
      }),

    clearPrediction: () =>
      set({
        prediction: null,
        selectedEvent: null,
        loading: false,
        error: null,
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