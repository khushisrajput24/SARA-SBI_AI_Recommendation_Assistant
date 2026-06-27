"use client";

import { create } from "zustand";

import {

    FutureEngineResponse,

    FutureProjection,

    TimelineEvent,

    FutureYearData

} from "@/lib/types";

interface FutureStore {

    data: FutureEngineResponse | null;

    selectedYear: number;

    loading: boolean;

    error: string | null;

    setFutureData: (

        data: FutureEngineResponse

    ) => void;

    setSelectedYear: (

        year: number

    ) => void;

    setLoading: (

        loading: boolean

    ) => void;

    setError: (

        error: string | null

    ) => void;

}

export const useFutureStore =

create<FutureStore>((set) => ({

    data: null,

    selectedYear: 2030,

    loading: false,

    error: null,

    setFutureData: (data) =>

        set({

            data,

            selectedYear:

            data.selectedYear

        }),

    setSelectedYear: (year) =>

        set({

            selectedYear: year

        }),

    setLoading: (loading) =>

        set({

            loading

        }),

    setError: (error) =>

        set({

            error

        })

}));