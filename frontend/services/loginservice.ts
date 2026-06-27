const API = process.env.NEXT_PUBLIC_API || "http://127.0.0.1:8000";

export async function login(mpin: string) {

    const response = await fetch(

        `${API}/login`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                mpin

            })

        }

    );

    if (!response.ok) {

        throw new Error("Login failed");

    }

    return response.json();

}