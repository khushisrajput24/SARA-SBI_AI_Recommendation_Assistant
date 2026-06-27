"use client";

import { create } from "zustand";

import {

    AdvisorState,

    ChatMessage,

    CustomerContext

} from "@/lib/advisorTypes";

interface AdvisorStore extends AdvisorState {

    context: CustomerContext | null;

    setContext: (

        context: CustomerContext

    ) => void;

    addMessage: (

        message: ChatMessage

    ) => void;

    clearMessages: () => void;

    setLoading: (

        loading: boolean

    ) => void;

    startCall: () => void;

    endCall: () => void;

    toggleMute: () => void;

    updateDuration: (

        seconds: number

    ) => void;

}

export const useAdvisorStore = create<AdvisorStore>((set) => ({

    messages: [],

    loading: false,

    context: null,

    call: {

        connected: false,

        muted: false,

        duration: 0

    },

    setContext: (context) =>

        set({

            context

        }),

    addMessage: (message) =>

        set((state) => ({

            messages: [

                ...state.messages,

                message

            ]

        })),

    clearMessages: () =>

        set({

            messages: []

        }),

    setLoading: (loading) =>

        set({

            loading

        }),

    startCall: () =>

        set((state) => ({

            call: {

                ...state.call,

                connected: true,

                duration: 0

            }

        })),

    endCall: () =>

        set((state) => ({

            call: {

                ...state.call,

                connected: false,

                duration: 0

            }

        })),

    toggleMute: () =>

        set((state) => ({

            call: {

                ...state.call,

                muted: !state.call.muted

            }

        })),

    updateDuration: (seconds) =>

        set((state) => ({

            call: {

                ...state.call,

                duration: seconds

            }

        }))

}));