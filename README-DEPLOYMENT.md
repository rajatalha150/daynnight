# Day & Night Inc. - On-Premise Deployment Guide

## Prerequisites

### System Requirements
- **OS**: Ubuntu 20.04+ / CentOS 8+ / RHEL 8+
- **RAM**: Minimum 2GB, Recommended 4GB+
- **Storage**: Minimum 10GB free space
- **Network**: Port 3000 available

### Software Requirements
- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher
- **PostgreSQL**: Version 12.0 or higher

## Installation Steps

### 1. Install PostgreSQL

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

**CentOS/RHEL:**
```bash
sudo yum install postgresql-server postgresql-contrib
sudo postgresql-setup initdb
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Install Node.js

**Ubuntu/Debian:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**CentOS/RHEL:**
```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

### 3. Setup Database

```bash
# Switch to postgres user and run setup script
sudo -u postgres psql -f scripts/setup-database.sql
```

### 4. Configure Environment

```bash
# Copy environment file
cp .env.local.example .env.local

# Edit database credentials if needed
nano .env.local
```

### 5. Install Dependencies and Build

```bash
# Install npm dependencies
npm install

# Build the application
npm run build
```

### 6. Start the Application

**Production Mode:**
```bash
npm start
```

**Development Mode:**
```bash
npm run dev
```

## Configuration

### Database Configuration
Default database settings in `.env.local`:
- **Database**: `daynnight_db`
- **User**: `daynnight`
- **Password**: `daynnight123`
- **Host**: `localhost`
- **Port**: `5432`

### Application Configuration
- **Port**: 3000 (default)
- **Environment**: Production

## Security Considerations

### Database Security
1. Change default database password:
```sql
ALTER USER daynnight WITH PASSWORD 'your-secure-password';
```

2. Update `.env.local` with new password

3. Configure PostgreSQL authentication in `/etc/postgresql/*/main/pg_hba.conf`

### Application Security
1. Change `NEXTAUTH_SECRET` in `.env.local`
2. Configure firewall to allow only necessary ports
3. Use reverse proxy (nginx/apache) for production
4. Enable SSL/TLS certificates

## Monitoring and Maintenance

### Log Files
- Application logs: Check console output
- PostgreSQL logs: `/var/log/postgresql/`

### Database Management

**Setup Database:**
```bash
npm run db:setup
```

**Backup Database:**
```bash
./scripts/backup-database.sh
```

**Restore Database:**
```bash
./scripts/restore-database.sh ./backups/daynnight_backup_20241201_143022.sql.gz
```

**Reset Database:**
```bash
npm run db:reset
```

**Update Existing Database:**
```bash
npm run db:update
```

### Performance Tuning
1. Configure PostgreSQL memory settings
2. Enable connection pooling
3. Optimize database queries
4. Monitor system resources

## Testing

### Authentication System Test
```bash
./scripts/test-auth.sh
```

### Manual Testing
- **Homepage**: http://localhost:3000
- **Sign In**: http://localhost:3000/auth/signin
- **Sign Up**: http://localhost:3000/auth/signup
- **Account Dashboard**: http://localhost:3000/account
- **Admin Panel**: http://localhost:3000/admin

### Sample Credentials
- **Admin**: admin@daynightsupplies.com / admin123
- **Customer**: customer@example.com / customer123

## Docker Deployment

### Quick Start with Docker
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Troubleshooting

### Common Issues

**Database Connection Error:**
- Check PostgreSQL service: `sudo systemctl status postgresql`
- Verify credentials in `.env.local`
- Check PostgreSQL logs: `sudo tail -f /var/log/postgresql/postgresql-*.log`

**Authentication Issues:**
- Verify NEXTAUTH_SECRET is set in `.env.local`
- Check NEXTAUTH_URL matches your domain
- Clear browser cookies and localStorage
- Test with sample credentials: admin@daynightsupplies.com / admin123

**Port Already in Use:**
- Kill existing processes: `sudo lsof -ti:3000 | xargs kill -9`
- Change port in `package.json` scripts

**Permission Errors:**
- Fix file permissions: `chmod -R 755 /path/to/app`
- Check PostgreSQL user permissions
- Ensure scripts are executable: `chmod +x scripts/*.sh`

## Support

For technical support:
- **Email**: support@daynightsupplies.com
- **Phone**: (516) 968-0205

## Features Implemented

### ✅ Shopping Cart & Checkout
- **Cart Context**: Global state management with localStorage persistence
- **Add to Cart**: Products can be added from Best Sellers section
- **Cart UI**: Slide-out cart with item management
- **Quantity Control**: Increase/decrease item quantities
- **Remove Items**: Delete items from cart
- **Cart Counter**: Real-time item count in header
- **Checkout Page**: Complete checkout form with shipping and payment
- **Order Processing**: API endpoint for order creation
- **Order Confirmation**: Success page after order completion

### ✅ User Authentication & Accounts
- **NextAuth Integration**: Secure authentication with JWT
- **User Registration**: Complete signup with profile information
- **User Login**: Secure signin with credentials
- **User Profiles**: Editable profile management
- **Session Management**: Persistent login sessions
- **Protected Routes**: Account pages require authentication

### ✅ Order History
- **Order Tracking**: Complete order history for logged-in users
- **Order Details**: View items, quantities, and order status
- **Order Status**: Pending, processing, shipped, delivered tracking
- **User-Order Linking**: Orders associated with user accounts

### ✅ Wishlist Functionality
- **Add to Wishlist**: Heart icon functionality on products
- **Wishlist Management**: View and remove wishlist items
- **Wishlist to Cart**: Easy conversion from wishlist to cart
- **User-Specific**: Personal wishlist for each user
- **Persistent Storage**: Database-backed wishlist storage

### ✅ Database Integration
- **User Management**: Complete user table with profiles
- **Order Management**: Orders linked to users with full details
- **Wishlist Storage**: User-specific wishlist with product relationships
- **Security**: Password hashing with bcrypt
- **Indexes**: Optimized database queries with proper indexing

### ✅ Product Details & Shopping Experience
- **Product Detail Pages**: Individual product pages with full information
- **Product Image Galleries**: Multiple images per product with thumbnails
- **Product Variants**: Size, color, and other variant options with pricing
- **Inventory Management**: Real-time stock tracking and management
- **Product Search**: Full-text search with filters and sorting
- **Advanced Filtering**: Category, price range, stock status filters
- **Product Tags**: Searchable product tags and categories
- **Stock Status**: Real-time inventory display and low stock alerts

### ✅ Order Management & Communication
- **Complete Order System**: Customer order placement with full details
- **Order Status Tracking**: Real-time order status updates and history
- **Order Number Generation**: Automatic unique order number creation
- **Email Notifications**: Order confirmation and status update emails
- **Order Tracking Page**: Public order tracking with order number and email
- **Admin Order Management**: Complete order management dashboard
- **Status History**: Full audit trail of order status changes
- **Automatic Stock Updates**: Inventory automatically updated on orders

## Next Steps

To complete the e-commerce functionality:
1. Integrate real payment processing (Stripe/PayPal)
2. Add product reviews system
3. Implement shipping calculations
4. Add discount/coupon system
5. Implement advanced analytics
6. Add return/refund management