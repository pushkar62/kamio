# KAMIO Custom Jersey Website

A full-stack e-commerce website for custom sports jerseys with complete backend support, responsive design, and modern UI.

## 🚀 Features

### Frontend
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Beautiful, intuitive interface with shadcn/ui components
- **Product Catalog**: Browse jerseys by category with filtering and search
- **Product Customization**: Add names, numbers, and logos to jerseys
- **Shopping Cart**: Persistent cart with real-time updates
- **User Authentication**: Secure login/register with NextAuth.js
- **Order Management**: Complete order tracking and history
- **Bulk Orders**: Special form for team/company orders

### Backend
- **RESTful API**: Complete API with proper error handling
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with secure session management
- **Payment Processing**: Stripe integration for secure payments
- **File Upload**: Image upload support for customizations
- **Email Notifications**: Order confirmations and updates
- **Admin Panel**: Product and order management

### Technologies Used
- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma, PostgreSQL
- **Authentication**: NextAuth.js
- **Payment**: Stripe
- **UI Components**: shadcn/ui, Radix UI
- **Styling**: Tailwind CSS, CSS Modules
- **Database**: PostgreSQL
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ 
- pnpm (recommended) or npm
- PostgreSQL database
- Stripe account (for payments)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd custom-jersey-site
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/kamio_jerseys"

   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"

   # Stripe
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."

   # UploadThing (optional - for file uploads)
   UPLOADTHING_SECRET="sk_live_..."
   UPLOADTHING_APP_ID="your-app-id"

   # Email (optional - for notifications)
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT="587"
   SMTP_USER="your-email@gmail.com"
   SMTP_PASS="your-app-password"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run migrations
   npx prisma migrate dev --name init

   # Seed the database with sample data
   pnpm db:seed
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Schema

The application uses the following main entities:

- **Users**: Customer accounts with authentication
- **Products**: Jersey products with categories and variants
- **Cart**: Shopping cart items with customization
- **Orders**: Complete order management with payment status
- **Addresses**: User shipping addresses
- **Bulk Orders**: Special orders for teams/companies

## 🔧 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `GET /api/auth/[...nextauth]` - NextAuth.js endpoints

### Products
- `GET /api/products` - List products with filtering
- `GET /api/products/[id]` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[id]` - Update cart item
- `DELETE /api/cart/[id]` - Remove cart item

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `GET /api/orders/[id]` - Get order details

### Addresses
- `GET /api/addresses` - Get user's addresses
- `POST /api/addresses` - Add new address
- `PUT /api/addresses/[id]` - Update address
- `DELETE /api/addresses/[id]` - Delete address

### Checkout
- `POST /api/checkout/session` - Create Stripe checkout session

### Webhooks
- `POST /api/webhook/stripe` - Stripe webhook handler

## 🎨 Customization

### Adding New Product Categories
1. Add category to the database via Prisma
2. Update the category filter components
3. Add category-specific styling if needed

### Customizing Jersey Options
1. Modify the `customizationOptions` field in the Product model
2. Update the product detail page customization form
3. Adjust the cart and order display logic

### Styling
The project uses Tailwind CSS with custom components from shadcn/ui. To customize:
1. Modify `tailwind.config.js` for theme changes
2. Update component styles in `components/ui/`
3. Add custom CSS in `app/globals.css`

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms
1. Build the application: `pnpm build`
2. Start the production server: `pnpm start`
3. Set up environment variables
4. Configure your database connection

## 🔒 Security Features

- **Authentication**: Secure session management with NextAuth.js
- **Input Validation**: Zod schema validation for all API endpoints
- **SQL Injection Protection**: Prisma ORM with parameterized queries
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: NextAuth.js CSRF tokens
- **Secure Headers**: Next.js security headers
- **Payment Security**: Stripe's secure payment processing

## 📱 Responsive Design

The website is fully responsive with:
- Mobile-first design approach
- Breakpoints for tablet and desktop
- Touch-friendly interface elements
- Optimized images and loading
- Progressive Web App features

## 🧪 Testing

To run tests (when implemented):
```bash
pnpm test
```

## 📈 Performance

- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Caching**: Static generation and ISR
- **Bundle Optimization**: Tree shaking and minification
- **Database Optimization**: Proper indexing and queries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

## 🔄 Updates

To update the project:
```bash
# Update dependencies
pnpm update

# Run migrations if needed
npx prisma migrate dev

# Regenerate Prisma client
npx prisma generate
```

## 🎯 Roadmap

- [ ] Admin dashboard for order management
- [ ] Email notifications for order updates
- [ ] Advanced product filtering
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Multi-language support
- [ ] PWA features
- [ ] Analytics integration
- [ ] Bulk order management
- [ ] Advanced customization options

---

**Built with ❤️ using Next.js, React, and modern web technologies**
