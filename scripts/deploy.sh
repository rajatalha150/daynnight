#!/bin/bash

# Day & Night Inc. On-Premise Deployment Script

echo "🚀 Day & Night Inc. Deployment Script"
echo "======================================"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    echo "Ubuntu/Debian: sudo apt-get install postgresql postgresql-contrib"
    echo "CentOS/RHEL: sudo yum install postgresql-server postgresql-contrib"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup PostgreSQL database
echo "🗄️  Setting up PostgreSQL database..."
echo "Please run the following command as postgres user:"
echo "sudo -u postgres psql -f scripts/setup-database.sql"
echo ""
echo "Sample users and products will be created:"
echo "Admin: admin@daynightsupplies.com / admin123"
echo "Customer: customer@example.com / customer123"
echo "Products: 6 sample products with images and variants"
echo ""
read -p "Press Enter after you've run the database setup script..."

# Check environment variables
echo "🔧 Checking environment variables..."
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local file not found. Copying from example..."
    cp .env.local.example .env.local
    echo "📝 Please update .env.local with your actual values:"
    echo "   - Database credentials"
    echo "   - NextAuth secret"
    echo "   - SMTP settings"
    echo "   - Stripe API keys"
    echo ""
    read -p "Press Enter after updating .env.local..."
fi

# Build the application
echo "🔨 Building the application..."
npm run build

# Start the application
echo "🎉 Day & Night Inc. deployment complete!"
echo ""
echo "Application URL: http://localhost:3000"
echo ""
echo "Sample Login Credentials:"
echo "Admin: admin@daynightsupplies.com / admin123"
echo "Customer: customer@example.com / customer123"
echo ""
echo "Features Available:"
echo "✅ User Authentication & Registration"
echo "✅ Shopping Cart & Checkout"
echo "✅ Order History"
echo "✅ Wishlist Management"
echo "✅ User Profile Management"
echo "✅ Admin Dashboard"
echo "✅ Product Detail Pages"
echo "✅ Product Search & Filtering"
echo "✅ Inventory Management"
echo "✅ Product Variants & Images"
echo "✅ Order Management & Tracking"
echo "✅ Email Notifications"
echo "✅ Order Status Updates"
echo "✅ Stripe Payment Processing"
echo "✅ Tax Calculation (NY)"
echo "✅ Shipping Cost Calculation"
echo "✅ Product Reviews System"
echo "✅ Product Recommendations"
echo "✅ Recently Viewed Products"
echo "✅ Newsletter Subscription"
echo "✅ Advanced Product Filtering"
echo "✅ Inventory Tracking & Alerts"
echo "✅ Sales Analytics Dashboard"
echo "✅ Customer Support Chat"
echo "✅ Low Stock Notifications"
echo ""
echo "To start the application:"
echo "npm start (production)"
echo "npm run dev (development)"
echo ""
echo "To stop the application:"
echo "Ctrl+C"