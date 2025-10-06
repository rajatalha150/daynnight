# Day & Night Inc. E-commerce Platform - Developer Guide

## Table of Contents
1. [Application Overview](#application-overview)
2. [Architecture & Technology Stack](#architecture--technology-stack)
3. [Features & Functionality](#features--functionality)
4. [System Workflow](#system-workflow)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Setup & Deployment Guide](#setup--deployment-guide)
8. [Development Guidelines](#development-guidelines)
9. [Troubleshooting](#troubleshooting)

## Application Overview

Day & Night Inc. is a comprehensive e-commerce platform built with modern web technologies. It provides a complete online shopping experience with advanced features for both customers and administrators.

### Business Context
- **Company**: Day & Night Inc.
- **Location**: Long Island, NY 11580
- **Contact**: (516) 968-0205, support@daynightsupplies.com
- **Industry**: E-commerce retail platform for daily essentials

### Core Purpose
The platform serves as a full-featured e-commerce solution enabling:
- Product catalog management
- Customer shopping and checkout
- Order processing and fulfillment
- Business analytics and reporting
- Customer support operations

## Architecture & Technology Stack

### Frontend Architecture
```
Next.js 14 (App Router)
├── React 18 (Client Components)
├── TypeScript (Type Safety)
├── Tailwind CSS (Styling)
├── Lucide React (Icons)
└── NextAuth.js (Authentication)
```

### Backend Architecture
```
Next.js API Routes (Serverless)
├── PostgreSQL (Database)
├── Vercel Postgres SDK
├── bcryptjs (Password Hashing)
├── Nodemailer (Email Service)
└── Stripe (Payment Processing)
```

### State Management
```
React Context API
├── CartContext (Shopping Cart)
├── AuthProvider (Authentication)
└── Local Storage (Persistence)
```

### Database Layer
```
PostgreSQL 14+
├── Relational Schema
├── Triggers & Functions
├── Full-text Search (GIN Indexes)
└── JSONB for Flexible Data
```

## Features & Functionality

### Core E-commerce Features
1. **Product Management**
   - Product catalog with categories
   - Product variants (size, color, etc.)
   - Multiple product images
   - Inventory tracking
   - SKU management

2. **Shopping Experience**
   - Product search & filtering
   - Shopping cart with persistence
   - Wishlist functionality
   - Product recommendations
   - Recently viewed products

3. **User Management**
   - User registration & authentication
   - User profiles & account management
   - Order history
   - Address management

4. **Checkout & Payment**
   - Secure checkout process
   - Stripe payment integration
   - Tax calculation (NY state)
   - Shipping cost calculation
   - Order confirmation & tracking

### Advanced Features
1. **Reviews & Ratings**
   - Customer product reviews
   - Star rating system
   - Verified purchase badges
   - Review aggregation

2. **Business Intelligence**
   - Sales analytics dashboard
   - Inventory alerts
   - Low stock notifications
   - Product performance metrics

3. **Customer Support**
   - Live chat system
   - Support ticket management
   - Order tracking
   - FAQ system

4. **Marketing Features**
   - Newsletter subscription
   - Product recommendations
   - Recently viewed tracking
   - Email notifications

## System Workflow

### User Journey Flow
```
1. User Registration/Login
   ↓
2. Browse Products/Search
   ↓
3. Add to Cart/Wishlist
   ↓
4. Checkout Process
   ↓
5. Payment Processing
   ↓
6. Order Confirmation
   ↓
7. Order Fulfillment
   ↓
8. Order Tracking
```

### Data Flow Architecture
```
Frontend (React) ←→ API Routes (Next.js) ←→ Database (PostgreSQL)
     ↓                    ↓                      ↓
Context State         Business Logic        Data Persistence
     ↓                    ↓                      ↓
Local Storage        External APIs         Triggers/Functions
```

### Authentication Flow
```
1. User submits credentials
2. API validates against database
3. bcrypt verifies password hash
4. JWT token generated (NextAuth)
5. Session stored in cookies
6. Protected routes check session
```

### Payment Processing Flow
```
1. User enters payment info
2. Stripe creates payment intent
3. Frontend confirms payment
4. Backend processes order
5. Inventory updated
6. Email confirmation sent
7. Order tracking activated
```

## Database Schema

### Core Tables
```sql
-- Users and Authentication
users (id, email, password_hash, profile_data)
  ↓
orders (id, user_id, order_number, status, addresses)
  ↓
order_items (id, order_id, product_id, quantity, price)

-- Product Catalog
categories (id, name, slug, metadata)
  ↓
products (id, name, price, category_id, inventory)
  ↓
product_images (id, product_id, image_url, sort_order)
  ↓
product_variants (id, product_id, name, value, price_modifier)

-- Reviews and Ratings
product_reviews (id, product_id, user_id, rating, comment)

-- Business Logic
inventory_alerts (id, product_id, alert_type, threshold)
sales_analytics (product_id, date, units_sold, revenue)
support_chats (id, user_id, session_id, status)
```

### Key Relationships
- Users → Orders (One-to-Many)
- Orders → Order Items (One-to-Many)
- Products → Categories (Many-to-One)
- Products → Reviews (One-to-Many)
- Products → Variants (One-to-Many)

### Database Functions & Triggers
```sql
-- Automatic order number generation
generate_order_number() → DN20241201-0001

-- Inventory management
update_product_stock() → Triggered on order creation
check_inventory_alerts() → Low stock notifications

-- Analytics tracking
update_sales_analytics() → Daily sales aggregation
track_recently_viewed() → User behavior tracking
```

## API Endpoints

### Authentication APIs
```
POST /api/auth/register     - User registration
POST /api/auth/signin       - User login
GET  /api/auth/session      - Get current session
```

### Product APIs
```
GET  /api/products          - List products
GET  /api/products/[id]     - Get product details
POST /api/products          - Create product (admin)
PUT  /api/products/[id]     - Update product (admin)
```

### Cart & Orders
```
POST /api/orders            - Create order
GET  /api/orders            - List orders
GET  /api/orders/track      - Track order by number
PUT  /api/orders/[id]       - Update order status (admin)
```

### Search & Filtering
```
GET  /api/search            - Product search with filters
GET  /api/recommendations   - Product recommendations
GET  /api/categories        - List categories
```

### Business Logic
```
GET  /api/inventory         - Inventory management
GET  /api/analytics         - Sales analytics
POST /api/support-chat      - Customer support chat
POST /api/newsletter        - Newsletter subscription
```

### Payment Processing
```
POST /api/create-payment-intent  - Stripe payment intent
POST /api/webhooks/stripe        - Stripe webhooks
```

## Setup & Deployment Guide

### Prerequisites
- Debian/Ubuntu Linux system
- Node.js 18+ and npm
- PostgreSQL 14+
- Git
- Domain name (for production)

### 1. System Preparation

#### Update System
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install curl wget git build-essential -y
```

#### Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version  # Should be 18+
npm --version
```

#### Install PostgreSQL
```bash
sudo apt install postgresql postgresql-contrib -y
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Set postgres user password
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'your_secure_password';"
```

### 2. Database Setup

#### Create Database and User
```bash
sudo -u postgres psql
```

```sql
CREATE DATABASE daynnight_db;
CREATE USER daynnight WITH PASSWORD 'daynnight123';
GRANT ALL PRIVILEGES ON DATABASE daynnight_db TO daynnight;
\q
```

#### Configure PostgreSQL
```bash
sudo nano /etc/postgresql/14/main/postgresql.conf
```

Add/modify:
```
listen_addresses = 'localhost'
port = 5432
max_connections = 100
```

```bash
sudo nano /etc/postgresql/14/main/pg_hba.conf
```

Add:
```
local   daynnight_db    daynnight                       md5
host    daynnight_db    daynnight    127.0.0.1/32       md5
```

Restart PostgreSQL:
```bash
sudo systemctl restart postgresql
```

### 3. Application Deployment

#### Navigate to Application Directory
```bash
cd /path/to/daynnight  # Navigate to your application directory
```

#### Install Dependencies
```bash
npm install
```

#### Environment Configuration
```bash
cp .env.local.example .env.local
nano .env.local
```

Configure environment variables:
```env
# Database Configuration
POSTGRES_URL="postgres://daynnight:daynnight123@localhost:5432/daynnight_db"
POSTGRES_PRISMA_URL="postgres://daynnight:daynnight123@localhost:5432/daynnight_db"
POSTGRES_URL_NON_POOLING="postgres://daynnight:daynnight123@localhost:5432/daynnight_db"
POSTGRES_USER="daynnight"
POSTGRES_HOST="localhost"
POSTGRES_PASSWORD="daynnight123"
POSTGRES_DATABASE="daynnight_db"

# NextAuth Configuration
NEXTAUTH_URL="http://your-domain.com"
NEXTAUTH_SECRET="your-super-secret-key-here"

# Email Configuration (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Stripe Configuration
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Application Settings
NODE_ENV="production"
```

#### Database Initialization
```bash
# Initialize database schema
sudo -u postgres psql -f scripts/setup-database.sql

# Verify database setup
sudo -u postgres psql daynnight_db -c "\dt"
```

#### Build Application
```bash
npm run build
```

### 4. Production Deployment

#### Install PM2 Process Manager
```bash
sudo npm install -g pm2
```

#### Create PM2 Configuration
```bash
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [{
    name: 'daynnight-app',
    script: 'npm',
    args: 'start',
    cwd: process.cwd(),
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/var/log/daynnight/error.log',
    out_file: '/var/log/daynnight/out.log',
    log_file: '/var/log/daynnight/combined.log',
    time: true
  }]
}
```

#### Setup Logging
```bash
sudo mkdir -p /var/log/daynnight
sudo chown $USER:$USER /var/log/daynnight
```

#### Start Application
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 5. Nginx Reverse Proxy

#### Install Nginx
```bash
sudo apt install nginx -y
```

#### Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/daynnight
```

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/daynnight /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. SSL Certificate (Let's Encrypt)

#### Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

#### Obtain Certificate
```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 7. Firewall Configuration

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### 8. Backup Strategy

#### Database Backup Script
```bash
nano backup-db.sh
```

```bash
#!/bin/bash
BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

pg_dump -h localhost -U daynnight -d daynnight_db > $BACKUP_DIR/daynnight_backup_$DATE.sql

# Keep only last 7 days of backups
find $BACKUP_DIR -name "daynnight_backup_*.sql" -mtime +7 -delete
```

#### Setup Cron Job
```bash
chmod +x backup-db.sh
crontab -e
```

Add:
```
0 2 * * * /path/to/daynnight/backup-db.shTABASE="daynnight_db"

# NextAuth Configuration
NEXTAUTH_URL="http://your-domain.com"
NEXTAUTH_SECRET="your-super-secret-key-here"

# Email Configuration (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Stripe Configuration
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Application Settings
NODE_ENV="production"
```

#### Database Initialization
```bash
# Initialize database schema
sudo -u postgres psql -f scripts/setup-database.sql

# Verify database setup
sudo -u postgres psql daynnight_db -c "\dt"
```

#### Build Application
```bash
npm run build
```

### 4. Production Deployment

#### Install PM2 Process Manager
```bash
sudo npm install -g pm2
```



#### Setup Logging
```bash
sudo mkdir -p /var/log/daynnight
sudo chown $USER:$USER /var/log/daynnight
```

#### Start Application
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 5. Nginx Reverse Proxy

#### Install Nginx
```bash
sudo apt install nginx -y
```

#### Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/daynnight
```

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/daynnight /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. SSL Certificate (Let's Encrypt)

#### Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

#### Obtain Certificate
```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 7. Firewall Configuration

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

### 8. Backup Strategy



## Development Guidelines

### Code Structure
```
daynnight/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   ├── auth/              # Authentication Pages
│   ├── admin/             # Admin Dashboard
│   └── [pages]/           # Public Pages
├── components/            # React Components
├── contexts/              # React Contexts
├── hooks/                 # Custom Hooks
├── lib/                   # Utility Libraries
├── scripts/               # Database Scripts
└── types/                 # TypeScript Types
```

### Development Workflow
1. **Local Development**
   ```bash
   npm run dev          # Start development server
   npm run build        # Build for production
   npm run lint         # Run ESLint
   ```

2. **Database Management**
   ```bash
   npm run db:setup     # Initialize database
   npm run db:reset     # Reset database
   npm run backup       # Backup database
   ```

3. **Testing**
   ```bash
   npm run test:auth    # Test authentication
   npm run health       # Health check
   ```

### Code Standards
- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js configuration
- **Prettier**: Code formatting
- **Components**: Functional components with hooks
- **State**: React Context for global state
- **Styling**: Tailwind CSS utility classes

### Security Best Practices
1. **Authentication**
   - Password hashing with bcrypt
   - JWT tokens for sessions
   - Protected API routes

2. **Database**
   - Parameterized queries (SQL injection prevention)
   - Input validation
   - Role-based access control

3. **Environment**
   - Secure environment variables
   - HTTPS in production
   - CORS configuration

## Troubleshooting

### Common Issues

#### Database Connection Issues
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check database connectivity
psql -h localhost -U daynnight -d daynnight_db

# Reset database permissions
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE daynnight_db TO daynnight;"
```

#### Application Won't Start
```bash
# Check logs
pm2 logs daynnight-app

# Restart application
pm2 restart daynnight-app

# Check port availability
sudo netstat -tlnp | grep :3000
```

#### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version  # Should be 18+
```

#### Email Not Working
```bash
# Test SMTP configuration
npm run test:email

# Check environment variables
echo $SMTP_HOST $SMTP_USER
```

### Performance Optimization

#### Database Optimization
```sql
-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM products WHERE name ILIKE '%search%';

-- Update statistics
ANALYZE;

-- Reindex if needed
REINDEX DATABASE daynnight_db;
```

#### Application Monitoring
```bash
# Monitor PM2 processes
pm2 monit

# Check system resources
htop
df -h
free -m
```

### Maintenance Tasks

#### Regular Updates
```bash
# Update system packages
sudo apt update && sudo apt upgrade

# Update Node.js dependencies
npm audit
npm update

# Update database statistics
sudo -u postgres psql daynnight_db -c "ANALYZE;"
```

#### Log Management
```bash
# Rotate logs
pm2 flush

# Clean old logs
find /var/log/daynnight -name "*.log" -mtime +30 -delete
```

## Support & Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Stripe API Documentation](https://stripe.com/docs/api)

### Monitoring
- Application logs: `/var/log/daynnight/`
- Database logs: `/var/log/postgresql/`
- Nginx logs: `/var/log/nginx/`

### Contact Information
- **Technical Support**: support@daynightsupplies.com
- **Phone**: (516) 968-0205
- **Address**: Long Island, NY 11580

---

This guide provides comprehensive information for developers working with the Day & Night Inc. e-commerce platform. For additional support or questions, please refer to the contact information above.