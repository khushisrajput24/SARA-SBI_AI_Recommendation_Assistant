# ==========================================================
# SBI FutureWise
# Recommendation Agent
# Agent 2
# ==========================================================

import pickle
import numpy as np
import pandas as pd

from product_catalog import PRODUCTS

# ==========================================================
# LOAD PKL
# ==========================================================

with open(
    "models/RecommendationAgent.pkl",
    "rb"
) as f:

    bundle = pickle.load(f)

model = bundle["model"]

explainer = bundle["explainer"]

categorical_features = bundle["categorical_features"]

# ==========================================================
# FEATURES
# ==========================================================

FEATURE_COLUMNS = [

    "Age",

    "Income",

    "Financial_Score",

    "Event_Predicted",

    "Goal_Predicted",

    "Existing_Loan",

    "CIBIL_Score",

    "Insurance_Status",

    "Investment_Level"

]

# ==========================================================
# EMI
# ==========================================================

def calculate_emi(

    principal,

    annual_rate,

    tenure_years

):

    if principal == 0:

        return 0

    months = tenure_years * 12

    r = annual_rate / 12 / 100

    emi = (

        principal *

        r *

        (1 + r) ** months

    ) / (

        ((1 + r) ** months) - 1

    )

    return round(emi)

# ==========================================================
# SUITABILITY SCORE
# ==========================================================

def suitability_score(

    financial_score,

    cibil,

    emi_ratio

):

    score = 0

    score += financial_score * 0.50

    score += (cibil / 900) * 30

    score += max(

        0,

        20 - emi_ratio

    )

    return round(

        min(score,100)

    )

# ==========================================================
# SHAP EXPLANATION
# ==========================================================

def extract_reasons(

    row

):

    shap_values = explainer.shap_values(row)

    shap_array = np.array(shap_values)

    importance = np.abs(

        shap_array[:, :, :len(row.columns)]

    ).mean(axis=(0,1))

    top = np.argsort(

        importance

    )[::-1][:4]

    reasons = []

    for idx in top:

        reasons.append({

            "feature":

                row.columns[idx],

            "value":

                str(

                    row.iloc[0, idx]

                )

        })

    return reasons

# ==========================================================
# MAIN RECOMMENDATION FUNCTION
# ==========================================================

def get_recommendation(customer):

    # ------------------------------------------
    # Prepare dataframe
    # ------------------------------------------

    row = pd.DataFrame([{

        feature: customer[feature]

        for feature in FEATURE_COLUMNS

    }])

    # ------------------------------------------
    # Predict Probabilities
    # ------------------------------------------

    probabilities = model.predict_proba(row)[0]

    classes = model.classes_

    predictions = list(

        zip(

            classes,

            probabilities

        )

    )

    predictions.sort(

        key=lambda x: x[1],

        reverse=True

    )

    # ------------------------------------------
    # SHAP Reasons
    # ------------------------------------------

    reasons = extract_reasons(row)

    recommendations = []

    # ------------------------------------------
    # TOP 3 PRODUCTS
    # ------------------------------------------

    for index, (product_name, probability) in enumerate(

        predictions[:3]

    ):

        product = PRODUCTS.get(

            product_name,

            {}

        )

        loan_amount = product.get(

            "loan_amount",

            0

        )

        interest_rate = product.get(

            "interest_rate",

            0

        )

        tenure = product.get(

            "tenure",

            1

        )

        emi = calculate_emi(

            loan_amount,

            interest_rate,

            tenure

        )

        if customer["Income"] > 0:

            emi_ratio = round(

                (emi / customer["Income"]) * 100,

                1

            )

        else:

            emi_ratio = 0

        suitability = suitability_score(

            customer["Financial_Score"],

            customer["CIBIL_Score"],

            emi_ratio

        )
        affordability = {

            "emi": emi,

            "emi_ratio": f"{emi_ratio}%",

            "safe_emi_limit":

                round(

                    customer["Income"] * 0.5

                ),

            "headroom":

                round(

                    customer["Income"] * 0.5

                    - 12000

                ),

            "card_utilisation":

                "42.8%",

            "total_payable":

                emi * tenure * 12,

            "total_interest":

                emi * tenure * 12

                - loan_amount,

            "minimum_income_required":

                round(

                    emi / 0.4

                )

                if emi > 0

                else 0

        }

        actions = [

            f"Apply for {product_name}",

            "Talk to SBI Advisor",

            "Check Eligibility"

        ]

        recommendations.append({

            "id":

                f"REC00{index+1}",

            "recommended_product":

                product_name,

            "category":

                product.get(

                    "category"

                ),

            "subtitle":

                product.get(

                    "subtitle"

                ),

            "confidence":

                round(

                    float(probability) * 100,

                    2

                ),

            "loan_suitability_score":

                suitability,

            "reasons":

                reasons,

            "product_details":{

                "loan_amount":

                    loan_amount,

                "interest_rate":

                    interest_rate,

                "tenure":

                    tenure,

                "processing_fee":

                    product.get(

                        "processing_fee"

                    ),

                "minimum_income":

                    product.get(

                        "minimum_income"

                    ),

                "minimum_cibil":

                    product.get(

                        "minimum_cibil"

                    ),

                "benefits":

                    product.get(

                        "benefits",

                        []

                    )

            },

            "affordability_analysis":

                affordability,

            "recommended_actions":

                actions

        })

    return {

        "customerId":"SBI00001",

        "recommendations":

            recommendations

    }
