import joblib
import pandas as pd
import numpy as np

from insights import INSIGHTS

MODEL_PATH = "models/agent1_event_predictor.pkl"

# Load model only once when FastAPI starts
model = joblib.load(MODEL_PATH)


FEATURE_COLUMNS = [

    "Age",
    "Gender",
    "Occupation",
    "City",
    "City_Tier",
    "Marital_Status",
    "Dependents",

    "Monthly_Income",
    "Monthly_Expenses",
    "Savings_Ratio",

    "SIP_Amount",
    "FD_Amount",
    "PPF_Amount",

    "Existing_Loan",
    "Loan_Type",
    "EMI",

    "Credit_Card_Spend",
    "CIBIL_Score",

    "Jewellery_Expense",
    "Travel_Expense",
    "Medical_Expense",
    "Education_Expense",
    "Furniture_Expense",
    "Baby_Product_Expense",
    "Real_Estate_Expense",
    "Vehicle_Expense",
    "Insurance_Expense",

    "Online_Shopping",
    "Luxury_Spending",
    "Restaurant_Spending",
    "Entertainment_Spending"

]

# ==========================================================
# PREDICTION
# ==========================================================

def predict(customer_data):

    row = {}

    for column in FEATURE_COLUMNS:
        row[column] = customer_data[column]

    df = pd.DataFrame([row])

    probabilities = model.predict_proba(df)[0]

    classes = list(model.classes_)

    prediction_index = int(np.argmax(probabilities))

    predicted_event = classes[prediction_index]

    confidence = round(
        float(probabilities[prediction_index]) * 100,
        2
    )

    return {

        "predicted_event": predicted_event,

        "confidence": confidence,

        "timeline": INSIGHTS[predicted_event]["timeline"],

        "summary": INSIGHTS[predicted_event]["summary"],

        "signals": INSIGHTS[predicted_event]["signals"],

        "products": INSIGHTS[predicted_event]["products"]

    }