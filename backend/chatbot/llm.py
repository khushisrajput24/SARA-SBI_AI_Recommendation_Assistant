import os

import google.generativeai as genai

from dotenv import load_dotenv

from recommendation_agent import get_recommendation

from predictor import predict

from product_catalog import PRODUCTS

load_dotenv()

genai.configure(

    api_key=os.getenv("GEMINI_API_KEY")

)

model = genai.GenerativeModel(
    model_name="gemini-2.5-flash",
    system_instruction="""
You are SARA- SBI AI Recommendation Assistant.

You are a professional SBI Relationship Manager.

You explain AI-generated recommendations.

Never fabricate financial information.

Never change the recommended product.

Never recommend another product unless the provided recommendation changes.

Always use the customer profile, event prediction,
recommendation, affordability analysis and product information
provided in the prompt.

Keep answers professional and easy to understand.

Prefer bullet points wherever appropriate.
"""
)
def format_reasons(reasons):

    return "\n".join(

        f"• {r['feature']}: {r['value']}"

        for r in reasons

    )


def format_affordability(data):

    return f"""
Monthly EMI: ₹{data['emi']}
EMI Ratio: {data['emi_ratio']}
Safe EMI Limit: ₹{data['safe_emi_limit']}
Headroom: ₹{data['headroom']}
Total Payable: ₹{data['total_payable']}
Total Interest: ₹{data['total_interest']}
Minimum Income Required: ₹{data['minimum_income_required']}
"""

def format_product(product):

    if not product:

        return "No product details available."

    return f"""
Product: {product['name']}
Category: {product['category']}
Subtitle: {product['subtitle']}

Loan Amount:
₹{product['loan_amount']:,}

Interest Rate:
{product['interest_rate']}%

Processing Fee:
{product['processing_fee']}%

Tenure:
{product['tenure']} Years

Eligibility:
{chr(10).join('- '+x for x in product['eligibility'])}

Benefits:
{chr(10).join('- '+x for x in product['benefits'])}

Features:
{chr(10).join('- '+x for x in product['features'])}
"""

def generate_reply(

    customer,

    question

):

    recommendation = get_recommendation(

        customer

    )

    event = predict(

        customer

    )

    product = recommendation["recommended_product"]

    product_details = PRODUCTS.get(

        product,

        {}

    )

    prompt = f"""
You are SBI FutureWise AI.

You are NOT allowed to change the recommendation.

You only explain it.

-----------------------------------------

Customer Profile

Age :
{customer['Age']}

Income :
₹{customer['Income']}

Financial Score :
{customer['Financial_Score']}

CIBIL :
{customer['CIBIL_Score']}

-----------------------------------------

Predicted Event

{event['predicted_event']}

Timeline

{event['timeline']} months

-----------------------------------------

Recommended Product

{product}

Confidence

{recommendation['confidence']}%

Suitability

{recommendation['loan_suitability_score']}%

-----------------------------------------

AI Reasons

{format_reasons(recommendation["reasons"])}

-----------------------------------------

Affordability

{format_affordability(recommendation["affordability_analysis"])}

-----------------------------------------

Product Details

{format_product(product_details)}

-----------------------------------------

Customer Question

{question}

-----------------------------------------

Instructions

• Never change the recommendation.

• Never recommend another product.

• Explain in simple language.

• Use bullet points.

• Mention numbers wherever available.

• Sound like an SBI Relationship Manager.

"""

    response = model.generate_content(

        prompt

    )

    return response.text