from pydantic import BaseModel

# ======================================================
# AGENT 1
# EVENT PREDICTION
# ======================================================

class CustomerData(BaseModel):

    Age: int
    Gender: str
    Occupation: str
    City: str
    City_Tier: int
    Marital_Status: str
    Dependents: int

    Monthly_Income: float
    Monthly_Expenses: float
    Savings_Ratio: float

    SIP_Amount: float
    FD_Amount: float
    PPF_Amount: float

    Existing_Loan: int
    Loan_Type: str
    EMI: float

    Credit_Card_Spend: float
    CIBIL_Score: int

    Jewellery_Expense: float
    Travel_Expense: float
    Medical_Expense: float
    Education_Expense: float
    Furniture_Expense: float
    Baby_Product_Expense: float
    Real_Estate_Expense: float
    Vehicle_Expense: float
    Insurance_Expense: float

    Online_Shopping: float
    Luxury_Spending: float
    Restaurant_Spending: float
    Entertainment_Spending: float


# ======================================================
# AGENT 2
# PRODUCT RECOMMENDATION
# ======================================================

class RecommendationRequest(BaseModel):

    Age: int
    Income: float
    Financial_Score: float
    Event_Predicted: str
    Goal_Predicted: str
    Existing_Loan: str
    CIBIL_Score: int
    Insurance_Status: str
    Investment_Level: str


# ======================================================
# AGENT 3
# FUTURE ENGINE
# ======================================================

class FutureEngineRequest(BaseModel):

    customerId: int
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


# ======================================================
# LOGIN
# ======================================================

class LoginRequest(BaseModel):

    mpin: str


# ======================================================
# CUSTOMER REQUEST
# ======================================================

class CustomerRequest(BaseModel):

    customerId: int