from fastapi import APIRouter
from recommendation_agent import get_recommendation
from pydantic import BaseModel
from database import get_customer

from chatbot.conversation import (
    add_message,
    get_history,
    set_last_product
)

from chatbot.llm import generate_reply

router = APIRouter()


# ===========================================
# REQUESTS
# ===========================================

class ChatRequest(BaseModel):

    customerId: str

    message: str




# ===========================================
# CHAT
# ===========================================

@router.post("/advisor/chat")

def advisor_chat(request: ChatRequest):

    add_message(

        request.customerId,

        "user",

        request.message

    )

    customer = get_customer(request.customerId)

    if customer is None:
        return {"error": "Customer not found"}

    customer_profile = {
        "Age": customer["age"],
        "Income": customer["income"],
        "Financial_Score": customer["financial_score"],
        "Event_Predicted": customer["event_predicted"],
        "Goal_Predicted": customer["goal_predicted"],
        "Existing_Loan": customer["existing_loan"],
        "CIBIL_Score": customer["cibil_score"],
        "Insurance_Status": customer["insurance_status"],
        "Investment_Level": customer["investment_level"]
    }

    customer = get_customer(customerId)
    return get_recommendation(customer)

    set_last_product(

    request.customerId,

    recommendation["recommended_product"]

)
    customer = get_customer(
    request.customerId
)

    reply = generate_reply(

        customer_profile,

    request.message

)

    add_message(

        request.customerId,

        "assistant",

        reply

    )

    return {

        "reply": reply,

        "suggestions": [

            "Explain EMI",

            "Compare products",

            "Improve eligibility"

        ]

    }


# ===========================================
# HISTORY
# ===========================================

# ===========================================
# HISTORY
# ===========================================

@router.get("/advisor/history/{customerId}")

def history(customerId: str):

    history = get_history(customerId)

    return {

        "count": len(history),

        "messages": history

    }

# ===========================================
# START CALL
# ===========================================

@router.post("/advisor/start-call")

def start_call():

    return {

        "status": "connected"

    }


# ===========================================
# END CALL
# ===========================================

@router.post("/advisor/end-call")

def end_call():

    return {

        "status": "ended"

    }