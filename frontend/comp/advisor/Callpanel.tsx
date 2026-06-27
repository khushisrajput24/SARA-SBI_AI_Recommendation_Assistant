"use client";

import {

    Phone,

    PhoneOff,

    Mic,

    MicOff,

    Bot

} from "lucide-react";

import {

    startCall,

    endCall

} from "@/services/advisorService";

import {

    useAdvisorStore

} from "@/store/advisorStore";

export default function Callpanel() {

    const {

        context,

        call,

        startCall: start,

        endCall: stop,

        toggleMute

    } = useAdvisorStore();

    async function handleStart() {

        if (!context) return;

        await startCall(

            context.customerId

        );

        start();

    }

    async function handleEnd() {

        if (!context) return;

        await endCall(

            context.customerId

        );

        stop();

    }

    return (

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow">

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                <div className="flex items-center gap-5">

                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">

                        <Bot

                            size={34}

                            className="text-[#0C4DA2]"

                        />

                    </div>

                    <div>

                        <h2 className="text-2xl font-bold">

                            AI Voice Advisor

                        </h2>

                        <p className="mt-1 text-slate-500">

                            {

                                call.connected

                                    ? "Connected"

                                    : "Ready to Assist"

                            }

                        </p>

                    </div>

                </div>

                <div className="flex items-center gap-4">

                    <button

                        onClick={toggleMute}

                        className="rounded-full border p-4"

                    >

                        {

                            call.muted

                            ?

                            <MicOff />

                            :

                            <Mic />

                        }

                    </button>

                    {

                        !call.connected

                        ?

                        <button

                            onClick={handleStart}

                            className="flex items-center gap-3 rounded-full bg-green-600 px-7 py-4 text-white"

                        >

                            <Phone />

                            Start Call

                        </button>

                        :

                        <button

                            onClick={handleEnd}

                            className="flex items-center gap-3 rounded-full bg-red-600 px-7 py-4 text-white"

                        >

                            <PhoneOff />

                            End Call

                        </button>

                    }

                </div>

            </div>

        </div>

    );

}