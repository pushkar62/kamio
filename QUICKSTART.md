# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Prerequisites
- Node.js 18+ installed
- PostgreSQL database running
- Stripe account (for payments)

### 2. Quick Setup
```bash
# Clone and setup
git clone <your-repo>
cd custom-jersey-site

# Run setup script
./scripts/setup.sh

# Or manually:
pnpm install
cp .env.example .env.local  # Update with your values
npx prisma generate
```

### 3. Database Setup
```bash
# Start PostgreSQL (macOS with Homebrew)
brew services start postgresql

# Create database
createdb kamio_jerseys

# Run migrations
npx prisma migrate dev --name init

# Seed with sample data
pnpm db:seed
```

### 4. Environment Variables
Update `.env.local` with your values:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/kamio_jerseys"
NEXTAUTH_SECRET="your-secret-key"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

### 5. Start Development
```bash
pnpm dev
```

Visit http://localhost:3000

## 🎯 What's Included

✅ **Complete Backend API**
- User authentication
- Product management
- Shopping cart
- Order processing
- Payment integration
- Address management

✅ **Responsive Frontend**
- Modern UI with Tailwind CSS
- Product catalog
- Customization options
- Checkout process
- User dashboard

✅ **Database**
- PostgreSQL with Prisma ORM
- Complete schema
- Sample data

✅ **Payment Processing**
- Stripe integration
- Secure checkout
- Webhook handling

## 🔧 Common Issues

### Database Connection Error
```bash
# Check if PostgreSQL is running
brew services list | grep postgresql

# Start if not running
brew services start postgresql
```

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Prisma Errors
```bash
# Reset database
npx prisma migrate reset

# Regenerate client
npx prisma generate
```

## 📱 Test the Application

1. **Browse Products**: Visit `/catalogue`
2. **Register/Login**: Use `/register` or `/login`
3. **Add to Cart**: Customize and add jerseys
4. **Checkout**: Complete purchase flow
5. **View Orders**: Check order history

## 🎨 Customization

- **Products**: Add via `/api/products` (admin only)
- **Categories**: Modify in Prisma schema
- **Styling**: Update Tailwind classes
- **Features**: Extend API endpoints

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy automatically

### Manual Deployment
```bash
pnpm build
pnpm start
```

## 📞 Support

- Check README.md for detailed docs
- Review API endpoints in `/app/api`
- Examine database schema in `prisma/schema.prisma`

---

**Ready to build amazing custom jerseys! 🏏⚽🏀**
