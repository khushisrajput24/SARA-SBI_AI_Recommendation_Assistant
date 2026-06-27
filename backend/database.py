import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase = create_client(
    SUPABASE_URL,
    SUPABASE_KEY
)

TABLE_NAME = "customers"


# =====================================================
# VERIFY MPIN
# =====================================================

def verify_mpin(mpin: str):

    print("Searching MPIN:", repr(mpin))

    response = (
        supabase
        .table(TABLE_NAME)
        .select("*")
        .eq("mpin", str(mpin))
        .execute()
    )

    print("Rows Returned:", len(response.data))
    print(response.data)

    if len(response.data) == 0:
        return None

    return response.data[0]


# =====================================================
# GET CUSTOMER
# =====================================================

def get_customer(customer_id: int):

    response = (
        supabase
        .table(TABLE_NAME)
        .select("*")
        .eq("customer_id", customer_id)
        .execute()
    )

    if len(response.data) == 0:
        return None

    return response.data[0]