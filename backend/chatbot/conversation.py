from collections import defaultdict

# =====================================================
# Conversation Memory
# =====================================================

CONVERSATIONS = defaultdict(list)

LAST_PRODUCT = {}

# =====================================================
# Add Message
# =====================================================

def add_message(customer_id, role, message):

    CONVERSATIONS[customer_id].append({

        "role": role,

        "message": message

    })

# =====================================================
# Get History
# =====================================================

def get_history(customer_id):

    return CONVERSATIONS.get(customer_id, [])

# =====================================================
# Clear
# =====================================================

def clear_history(customer_id):

    CONVERSATIONS[customer_id] = []

    LAST_PRODUCT.pop(customer_id, None)

# =====================================================
# Last Product
# =====================================================

def set_last_product(customer_id, product):

    LAST_PRODUCT[customer_id] = product


def get_last_product(customer_id):

    return LAST_PRODUCT.get(customer_id)