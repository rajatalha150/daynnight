# Day & Night Inc. - E-commerce Platform

A modern e-commerce platform built with Next.js 14, TypeScript, Tailwind CSS, and Vercel Postgres.

## Features

- 🎨 Modern, responsive design
- 🛒 Shopping cart with persistence
- 👤 User authentication & profiles
- 💳 Stripe payment processing
- 📦 Order management & tracking
- 🔍 Advanced search & filtering
- 📱 Mobile-first approach
- 🚀 Serverless architecture
- 💾 PostgreSQL database
- 📧 Email notifications
- 💰 Tax & shipping calculation

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Node.js)
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Email**: Nodemailer
- **Icons**: Lucide React

## Getting Started

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your Vercel Postgres credentials.

3. **Initialize the database:**
   ```bash
   curl -X POST http://localhost:3000/api/products
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)**

## Deployment on Vercel

1. **Connect your repository to Vercel**
2. **Add environment variables in Vercel dashboard**
3. **Deploy automatically on push to main branch**

## Database Setup

The app uses Vercel Postgres (free tier). After deployment:

1. Create a Postgres database in Vercel dashboard
2. Copy the connection strings to your environment variables
3. Initialize the database by calling the `/api/products` POST endpoint

## Project Structure

```
├── app/
│   ├── api/products/          # API routes
│   ├── globals.css           # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/              # React components
├── lib/                    # Database utilities
└── public/                 # Static assets
```

## Features Implemented

### Core E-commerce
- ✅ Product catalog with categories
- ✅ Shopping cart with localStorage persistence
- ✅ Checkout process with order confirmation
- ✅ Order history and tracking
- ✅ Product search and filtering
- ✅ Product detail pages with image galleries
- ✅ Product variants and inventory management

### User Management
- ✅ User registration and authentication
- ✅ User profiles and account management
- ✅ Wishlist functionality
- ✅ Order history

### Payment & Financial
- ✅ Stripe payment processing
- ✅ Tax calculation (NY state)
- ✅ Shipping cost calculation
- ✅ Secure payment forms

### Admin Features
- ✅ Admin dashboard
- ✅ Inventory management
- ✅ Order status management
- ✅ User management

### Communication
- ✅ Email notifications for orders
- ✅ Order status updates
- ✅ Public order tracking

### Enhanced Features
- ✅ Product reviews and ratings system
- ✅ Product recommendations engine
- ✅ Recently viewed products tracking
- ✅ Newsletter subscription system
- ✅ Advanced product filtering and sorting

### Business Logic
- ✅ Inventory tracking with automatic alerts
- ✅ Low stock notifications
- ✅ Sales analytics and reporting
- ✅ Customer support chat system

### Technical
- ✅ Responsive design
- ✅ Database integration with PostgreSQL
- ✅ RESTful API endpoints
- ✅ Full-text search with indexes
- ✅ Automated deployment scripts

## Contact Information

- **Phone**: (516) 968-0205
- **Email**: support@daynightsupplies.com
- **Address**: Long Island, NY 11580

## Payment Setup

### Stripe Account Setup
1. Create account at https://stripe.com
2. Complete business verification with EIN
3. Get API keys from dashboard
4. Add to environment variables:
   ```
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

### Test Payment
- Test Card: 4242 4242 4242 4242
- Expiry: Any future date
- CVV: Any 3 digits

## Scripts

- `npm run dev` - Development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:setup` - Setup database
- `npm run db:update-payment` - Add payment fields to existing DB
- `npm run db:update-enhanced` - Add enhanced features to existing DB
- `npm run db:update-business` - Add business logic features to existing DB
- `npm run deploy` - Full deployment script
- `npm run test:auth` - Test authentication system