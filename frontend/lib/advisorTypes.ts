// ======================================================
// CHAT MESSAGE
// ======================================================

export interface ChatMessage {

    id: string;

    role: "user" | "assistant";

    message: string;

    timestamp: string;

}

// ======================================================
// CUSTOMER CONTEXT
// ======================================================

export interface CustomerContext {

    customerId: string;

    customerName: string;

    recommendedProduct?: string;

    eventPrediction?: string;

    goalPrediction?: string;

}

// ======================================================
// CHAT REQUEST
// ======================================================

export interface ChatRequest {

    customerId: string;

    message: string;

}

// ======================================================
// CHAT RESPONSE
// ======================================================

export interface ChatResponse {

    reply: string;

    suggestions: string[];

}

// ======================================================
// CALL STATE
// ======================================================

export interface CallState {

    connected: boolean;

    muted: boolean;

    duration: number;

}

// ======================================================
// STORE
// ======================================================

export interface AdvisorState {

    messages: ChatMessage[];

    loading: boolean;

    call: CallState;

}