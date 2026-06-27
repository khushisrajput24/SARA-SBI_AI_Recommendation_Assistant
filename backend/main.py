from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import CustomerData
from predictor import predict
from recommendation_agent import get_recommendation
from schemas import RecommendationRequest
from chatbot.advisor import router as advisor_router
# from future_engine import router as future_router
from database import (
    verify_mpin,
    get_customer
)

from schemas import LoginRequest
from schemas import CustomerRequest

app = FastAPI(
    title="SBI FutureWise API",
    version="1.0.0"
)
# app.include_router(future_router)
# ======================================================
# CORS
# ======================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ======================================================
# HOME
# ======================================================

@app.get("/")
def home():

    return {

        "message": "SBI FutureWise Backend Running"

    }

    # ======================================================
# LOGIN
# ======================================================

@app.post("/login")
def login(request: LoginRequest):

    print("=" * 60)
    print("REQUEST MPIN:", repr(request.mpin))
    print("TYPE:", type(request.mpin))

    customer = verify_mpin(request.mpin)

    print("CUSTOMER FOUND:", customer)
    print("=" * 60)

    if customer is None:
        return {
            "success": False,
            "message": "Invalid MPIN"
        }

    return {
        "success": True,
        "customerId": customer["customer_id"],
        "name": customer["full_name"],
        "city": customer["city"],
        "riskProfile": customer["risk_profile"]
    }
# ======================================================
# EVENT PREDICTION
# ======================================================

@app.post("/event-prediction")

def event_prediction(request: CustomerRequest):

    customer = get_customer(

        request.customerId

    )

    prediction_input = {

    "Age": customer["age"],

    "Gender": customer["gender"],

    "Occupation": customer["occupation"],

    "City": customer["city"],

    "City_Tier": 1,

    "Marital_Status": customer["marital_status"],

    "Dependents": customer["dependents"],

    "Monthly_Income": customer["monthly_income"],

    "Monthly_Expenses": customer["monthly_expenses"],

    "Savings_Ratio": customer["savings_ratio"],

    "SIP_Amount": customer["sip_amount"],

    "FD_Amount": customer["fd_amount"],

    "PPF_Amount": customer["ppf_amount"],

    "Existing_Loan":

        1 if customer["existing_loan"] == "Yes"

        else 0,

    "Loan_Type": customer["loan_type"],

    "EMI": customer["loan_emi"],

    "Credit_Card_Spend":

        customer["credit_card_spend"],

    "CIBIL_Score":

        customer["cibil_score"],

    "Jewellery_Expense":

        customer["jewellery_expense"],

    "Travel_Expense":

        customer["travel_expense"],

    "Medical_Expense":

        customer["medical_expense"],

    "Education_Expense":

        customer["education_expense"],

    "Furniture_Expense":

        customer["furniture_expense"],

    "Baby_Product_Expense":

        customer["baby_product_expense"],

    "Real_Estate_Expense":

        customer["real_estate_expense"],

    "Vehicle_Expense":

        customer["vehicle_expense"],

    "Insurance_Expense":

        customer["insurance_expense"],

    "Online_Shopping":

        customer["upi_transactions_month"],

    "Luxury_Spending": 0,

    "Restaurant_Spending": 0,

    "Entertainment_Spending": 0

}

    result = predict(

        prediction_input

)

    confidence = result["confidence"]

    if confidence >= 80:
        priority = "High"

    elif confidence >= 60:
        priority = "Medium"

    else:
        priority = "Low"

    return {

        "customerId": "SBI00001",

        "events": [

            {

                "id": "EV001",

                "title": result["predicted_event"],

                "confidence": confidence,

                "timeline_months": result["timeline"],

                "priority": priority,

                "explanation": result["summary"],

                "behaviour_signals": {

                    "savings_growth": 82,

                    "spending_reduction": 61,

                    "salary_stability": 90,

                    "investment_growth": 73,

                    "property_interest": 88,

                    "loan_eligibility": 84

                },

                "recommended_products": [

                    {

                        "id": f"P{i+1}",

                        "name": product,

                        "score": round(confidence - (i * 5), 1)

                    }

                    for i, product in enumerate(result["products"])

                ]

            }

        ],

        "spendingTrend": [

            {"month": "Jan", "amount": 42000},
            {"month": "Feb", "amount": 45000},
            {"month": "Mar", "amount": 47000},
            {"month": "Apr", "amount": 52000},
            {"month": "May", "amount": 54000},
            {"month": "Jun", "amount": 61000}

        ],

        "categoryDistribution": [

            {

                "category": "Savings",

                "amount": 40

            },

            {

                "category": "Shopping",

                "amount": 18

            },

            {

                "category": "Travel",

                "amount": 12

            },

            {

                "category": "Food",

                "amount": 15

            },

            {

                "category": "Bills",

                "amount": 15

            }

        ]

    }
# AGENT 2
# PRODUCT RECOMMENDATION

@app.post("/recommendations")

def recommendations(

    request: CustomerRequest

):

    customer = get_customer(

        request.customerId

    )

    recommendation_input = {

    "Age": customer["age"],

    "Income": customer["monthly_income"],

    "Financial_Score": (

        customer["savings_ratio"] * 100

    ),

    "Event_Predicted": "Unknown",

    "Goal_Predicted": "Unknown",

    "Existing_Loan":

        customer["existing_loan"],

    "CIBIL_Score":

        customer["cibil_score"],

    "Insurance_Status":

        "Insured"

        if customer["insurance_expense"] > 0

        else "Not Insured",

    "Investment_Level":

        "High"

        if (

            customer["sip_amount"]

            +

            customer["fd_amount"]

            +

            customer["ppf_amount"]

        ) > 300000

        else "Medium"

}
    return get_recommendation(

    recommendation_input

)
app.include_router(advisor_router)