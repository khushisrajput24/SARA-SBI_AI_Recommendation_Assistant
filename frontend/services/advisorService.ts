const API = "http://127.0.0.1:8000";

// ======================================================
// SEND CHAT MESSAGE
// ======================================================

export async function sendMessage(message: string) {

    const customerId = Number(
        localStorage.getItem("customerId")
    );

    const response = await fetch(

        `${API}/advisor/chat`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                customerId,

                message

            })

        }

    );

    if (!response.ok) {

        throw new Error("Failed to send message");

    }

    return response.json();

}

// ======================================================
// START CALL
// ======================================================

export async function startCall() {

    const customerId = Number(
        localStorage.getItem("customerId")
    );

    const response = await fetch(

        `${API}/advisor/start-call`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                customerId

            })

        }

    );

    if (!response.ok) {

        throw new Error("Unable to start call");

    }

    return response.json();

}

// ======================================================
// END CALL
// ======================================================

export async function endCall() {

    const customerId = Number(
        localStorage.getItem("customerId")
    );

    const response = await fetch(

        `${API}/advisor/end-call`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                customerId

            })

        }

    );

    if (!response.ok) {

        throw new Error("Unable to end call");

    }

    return response.json();

}

// ======================================================
// CHAT HISTORY
// ======================================================

export async function getChatHistory() {

    const customerId = Number(
        localStorage.getItem("customerId")
    );

    const response = await fetch(

        `${API}/advisor/history/${customerId}`

    );

    if (!response.ok) {

        throw new Error("Unable to fetch history");

    }

    const data = await response.json();

    return data.messages;

}