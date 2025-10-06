#!/bin/bash

# Day & Night Inc. Authentication Test Script

echo "🧪 Testing Day & Night Inc. Authentication System"
echo "================================================="

BASE_URL="http://localhost:3000"

echo "Testing API endpoints..."

# Test user registration
echo "1. Testing user registration..."
curl -X POST "$BASE_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "firstName": "Test",
    "lastName": "User",
    "phone": "555-0123",
    "address": "123 Test St",
    "city": "Test City",
    "state": "TS",
    "zipCode": "12345"
  }' \
  -w "\nStatus: %{http_code}\n\n"

# Test user login
echo "2. Testing user login..."
curl -X POST "$BASE_URL/api/auth/signin" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@daynightsupplies.com",
    "password": "admin123"
  }' \
  -w "\nStatus: %{http_code}\n\n"

# Test products API
echo "3. Testing products API..."
curl -X GET "$BASE_URL/api/products" \
  -w "\nStatus: %{http_code}\n\n"

# Test product detail API
echo "4. Testing product detail API..."
curl -X GET "$BASE_URL/api/products/1" \
  -w "\nStatus: %{http_code}\n\n"

# Test search API
echo "5. Testing search API..."
curl -X GET "$BASE_URL/api/search?q=coffee" \
  -w "\nStatus: %{http_code}\n\n"

# Test order tracking API
echo "6. Testing order tracking API..."
curl -X GET "$BASE_URL/api/orders/track?orderNumber=DN20241201-0001&email=test@example.com" \
  -w "\nStatus: %{http_code}\n\n"

# Test categories API
echo "7. Testing categories API..."
curl -X GET "$BASE_URL/api/admin/categories" \
  -w "\nStatus: %{http_code}\n\n"

# Test payment intent creation
echo "8. Testing payment intent creation..."
curl -X POST "$BASE_URL/api/create-payment-intent" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 89.99,
    "currency": "usd"
  }' \
  -w "\nStatus: %{http_code}\n\n"

# Test reviews API
echo "9. Testing reviews API..."
curl -X GET "$BASE_URL/api/reviews?productId=1" \
  -w "\nStatus: %{http_code}\n\n"

# Test newsletter API
echo "10. Testing newsletter subscription..."
curl -X POST "$BASE_URL/api/newsletter" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@newsletter.com"
  }' \
  -w "\nStatus: %{http_code}\n\n"

# Test recommendations API
echo "11. Testing recommendations API..."
curl -X GET "$BASE_URL/api/recommendations?productId=1" \
  -w "\nStatus: %{http_code}\n\n"

# Test inventory API
echo "12. Testing inventory API..."
curl -X GET "$BASE_URL/api/inventory?type=low-stock" \
  -w "\nStatus: %{http_code}\n\n"

# Test analytics API
echo "13. Testing analytics API..."
curl -X GET "$BASE_URL/api/analytics?type=summary&days=7" \
  -w "\nStatus: %{http_code}\n\n"

# Test support chat API
echo "14. Testing support chat API..."
curl -X GET "$BASE_URL/api/support-chat" \
  -w "\nStatus: %{http_code}\n\n"

echo "✅ Authentication system test complete!"
echo ""
echo "Manual testing URLs:"
echo "- Homepage: $BASE_URL"
echo "- Sign In: $BASE_URL/auth/signin"
echo "- Sign Up: $BASE_URL/auth/signup"
echo "- Account: $BASE_URL/account"
echo "- Admin: $BASE_URL/admin"
echo "- Search: $BASE_URL/search?q=coffee"
echo "- Product Detail: $BASE_URL/product/1"
echo "- Inventory: $BASE_URL/admin/inventory"
echo "- Order Tracking: $BASE_URL/track-order"
echo "- Checkout: $BASE_URL/checkout"
echo ""
echo "Sample credentials:"
echo "Admin: admin@daynightsupplies.com / admin123"
echo "Customer: customer@example.com / customer123"
echo "Order Tracking: Use any order number with matching email"
echo ""
echo "Payment Testing:"
echo "Test Card: 4242 4242 4242 4242"
echo "Expiry: Any future date (e.g., 12/25)"
echo "CVV: Any 3 digits (e.g., 123)"