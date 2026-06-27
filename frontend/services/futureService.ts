import { FutureEngineResponse } from "@/lib/types";

const API = "http://127.0.0.1:8000";

// ======================================================
// FUTURE ENGINE
// ======================================================

export async function getFutureProjection(

    customerId: string,

    year: number

): Promise<FutureEngineResponse> {

    const response = await fetch(

        `${API}/future-engine`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                customerId,

                year

            })

        }

    );

    if (!response.ok) {

        throw new Error(

            "Unable to fetch future projection"

        );

    }

    return response.json();

}