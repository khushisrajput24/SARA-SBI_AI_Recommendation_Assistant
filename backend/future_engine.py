import pickle
import numpy as np
import pandas as pd

from pathlib import Path

from pydantic import BaseModel
MODEL_PATH = Path(

    "models/future_engine_models.pkl"

)

with open(

    MODEL_PATH,

    "rb"

) as f:

    model = pickle.load(f)

    class FutureRequest(BaseModel):

    customerId: str

    year: int

    age: int

    salary: float

    monthly_expense: float

    savings: float

    investments: float

    loan_amount: float

    loan_emi: float

    salary_growth_rate: float

    investment_return_rate: float

    dependents: int

    property_interest_score: float

    travel_score: float

    jewellery_score: float

    tax_saving_investment: float

def prepare_features(user):

    expense_ratio = (

        user.salary

        /

        12

    )

    expense_ratio = (

        user.monthly_expense

        /

        expense_ratio

    )

    debt_ratio = (

        user.loan_amount

        /

        (

            user.salary + 1

        )

    )

    emi_ratio = (

        user.loan_emi

        /

        (

            user.salary/12 + 1

        )

    )

    family_score = (

        user.dependents

        *

        user.monthly_expense

    )

    row = pd.DataFrame([{

        "age":user.age,

        "salary":user.salary,

        "monthly_expense":user.monthly_expense,

        "savings":user.savings,

        "investments":user.investments,

        "loan_amount":user.loan_amount,

        "loan_emi":user.loan_emi,

        "salary_growth_rate":user.salary_growth_rate,

        "investment_return_rate":

        user.investment_return_rate,

        "dependents":user.dependents,

        "property_interest_score":

        user.property_interest_score,

        "travel_score":

        user.travel_score,

        "jewellery_score":

        user.jewellery_score,

        "tax_saving_investment":

        user.tax_saving_investment,

        "expense_ratio":expense_ratio,

        "debt_ratio":debt_ratio,

        "emi_ratio":emi_ratio,

        "family_score":family_score

    }])

    return row

# ======================================================
# Predict Future Net Worth
# ======================================================

def predict_networth(user):

    X = prepare_features(user)

    prediction = model.predict(X)[0]

    return round(float(prediction), 2)

    # ======================================================
# Wealth Projection
# ======================================================

def generate_projection(

    user,

    predicted_networth,

    target_year

):

    current_year = 2026

    current_wealth = (

        user.savings +

        user.investments

    )

    years_to_target = max(

        1,

        2032 - current_year

    )

    # CAGR needed to reach model prediction

    cagr = (

        predicted_networth /

        max(current_wealth, 1)

    ) ** (

        1 / years_to_target

    ) - 1

    wealth = current_wealth

    projections = []

    for year in range(

        current_year,

        target_year + 1

    ):

        projections.append({

            "year": year,

            "value": round(wealth)

        })

        wealth *= (

            1 + cagr

        )

    return projections

# ======================================================
# Timeline Builder
# ======================================================

def build_timeline(

    user,

    projection

):

    scores = calculate_event_scores(user)

    risks = get_risks(user)

    opportunities = get_opportunities(user)

    timeline = []

    for name, score in scores.items():

        timeline.append({

            "id": f"EV-{name.replace(' ','')}",

            "title": name,

            "type": "event",

            "description": f"Predicted probability of {name.lower()}.",

            "probability": int(score * 100),

            "impact": min(

                95,

                int(score * 110)

            )

        })

    for risk in risks:

        timeline.append({

            "id": risk,

            "title": risk,

            "type": "risk",

            "description": risk,

            "probability": 70,

            "impact": 80

        })

    for item in opportunities:

        timeline.append({

            "id": item,

            "title": item,

            "type": "opportunity",

            "description": item,

            "probability": 90,

            "impact": 88

        })

    return timeline

# ======================================================
# Temporary Customer Loader
# Replace this with DB after MPIN integration
# ======================================================

def get_customer(customer_id):

    return FutureRequest(

        customerId=customer_id,

        year=2032,

        age=29,

        salary=1850000,

        monthly_expense=55000,

        savings=850000,

        investments=1250000,

        loan_amount=2500000,

        loan_emi=28000,

        salary_growth_rate=0.12,

        investment_return_rate=0.14,

        dependents=2,

        property_interest_score=84,

        travel_score=61,

        jewellery_score=42,

        tax_saving_investment=150000

    )

# ======================================================
# API Request
# ======================================================

class FutureEngineAPI(BaseModel):

    customerId: str

    year: int

    from fastapi import APIRouter

router = APIRouter()

# ======================================================
# Future Engine
# ======================================================

@router.post("/future-engine")

def future_engine(request: FutureEngineAPI):

    customer = get_customer(

        request.customerId

    )

    prediction = predict_networth(

        customer

    )

    projections = generate_projection(

        customer,

        prediction,

        request.year

    )

    timeline = build_timeline(

        customer,

        projections

    )

    scores = calculate_event_scores(

        customer

    )

    risks = get_risks(

        customer

    )

    opportunities = get_opportunities(

        customer

    )

    return {

        "currentYear": 2026,

        "selectedYear": request.year,

        "projections": projections,

        "summary": {

            "year": request.year,

            "projected_networth": prediction,

            "likely_events": list(scores.keys()),

            "risks": risks,

            "opportunities": opportunities

        },

        "timeline": timeline

    }

