# Day & Night Inc. - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### 1. Prerequisites
```bash
# Install PostgreSQL and Node.js (Ubuntu/Debian)
sudo apt update
sudo apt install postgresql postgresql-contrib nodejs npm

# Start PostgreSQL
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Setup Database
```bash
npm run db:setup
```

### 3. Install & Start
```bash
npm install
npm run build
npm start
```

### 4. Access Application
- **URL**: http://localhost:3000
- **Admin**: admin@daynightsupplies.com / admin123
- **Customer**: customer@example.com / customer123

## 🐳 Docker Quick Start

```bash
# One command deployment
docker-compose up -d

# Check status
docker-compose logs -f
```

## 🧪 Test Everything

```bash
# Health check
npm run health

# Test authentication
npm run test:auth
```

## 📋 Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server |
| `npm run health` | System health check |
| `npm run backup` | Backup database |
| `npm run db:reset` | Reset database with sample data |
| `npm run test:auth` | Test authentication system |

## 🔧 Troubleshooting

**Can't connect to database?**
```bash
sudo systemctl status postgresql
npm run db:setup
```

**Port 3000 in use?**
```bash
sudo lsof -ti:3000 | xargs kill -9
```

**Authentication not working?**
- Clear browser cookies
- Check `.env.local` file exists
- Try sample credentials: admin@daynightsupplies.com / admin123

## 📱 Features Ready to Use

✅ **User Registration & Login**  
✅ **Shopping Cart & Checkout**  
✅ **Order History**  
✅ **Wishlist Management**  
✅ **Admin Dashboard**  
✅ **Product Management**  
✅ **Product Detail Pages**  
✅ **Search & Filtering**  
✅ **Inventory Management**  
✅ **Product Variants & Images**  
✅ **Order Management & Tracking**  
✅ **Email Notifications**  
✅ **Order Status Updates**  

## 📞 Support

- **Email**: support@daynightsupplies.com
- **Phone**: (516) 968-0205