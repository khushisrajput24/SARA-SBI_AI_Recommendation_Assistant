"use client";

import { useEffect } from "react";

import ChatPanel from "@/comp/advisor/Chatpanel";
import CallPanel from "@/comp/advisor/Callpanel";

import { useAdvisorStore } from "@/store/advisorStore";

export default function AIAdvisorPage() {

    const setContext = useAdvisorStore(

        state => state.setContext

    );

    useEffect(() => {

        // Temporary customer
        // Later this will come from MPIN Login

        setContext({

            customerId: "SBI00001",

            customerName: "Rahul Sharma",

            recommendedProduct: "SBI Home Loan",

            eventPrediction: "Marriage",

            goalPrediction: "Home Purchase"

        });

    }, []);

    return (

        <main className="min-h-screen bg-slate-100">

            <div className="mx-auto max-w-7xl p-8">

                {/* PAGE HEADER */}

                <div className="mb-10">

                    <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">

                        AGENT 5

                    </p>

                    <h1 className="mt-2 text-5xl font-bold text-slate-900">

                        AI Financial Advisor

                    </h1>

                    <p className="mt-4 max-w-3xl text-lg text-slate-500">

                        Ask questions regarding your recommendations,

                        loans,

                        investments,

                        future planning,

                        insurance,

                        SBI products

                        and financial goals.

                    </p>

                </div>

                {/* VOICE PANEL */}

                <CallPanel />

                {/* CHAT */}

                <div className="mt-8">

                    <ChatPanel />

                </div>

            </div>

        </main>

    );

}