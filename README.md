# Lexora SaaS Platform

A complete enterprise-grade SaaS platform with Free Utilities and Premium AI Services.

## Features

✅ **User Authentication**
- Email/password authentication
- JWT tokens with refresh capability
- 2FA support
- Session management

✅ **Payment System**
- Razorpay integration
- Multiple subscription plans
- Wallet system with transactions
- Invoice tracking

✅ **Services**
- PDF tools (Split, Merge, Compress)
- Image processing
- AI services (OCR, Translation, Data Extraction)
- Utility calculators

✅ **Admin Panel**
- User management
- Payment monitoring
- Revenue analytics
- Support ticket management
- Audit logging

✅ **Frontend**
- Responsive UI with TailwindCSS
- React Router for navigation
- React Query for server state
- Zustand for client state
- React Hook Form for forms

## Tech Stack

**Backend:**
- Node.js 20+
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Razorpay, SendGrid, Twilio

**Frontend:**
- React 19
- Vite
- TypeScript
- TailwindCSS
- React Router v6
- React Query
- Zustand
- React Hook Form

**DevOps:**
- Docker & Docker Compose
- GitHub Actions CI/CD
- Render.com deployment

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 16
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/lexora-saas.git
cd lexora-saas

# Install dependencies
npm install

# Setup environment variables
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# Edit .env files with your configuration
nano apps/api/.env
nano apps/web/.env
```

### Database Setup

```bash
# Create and seed database
npm run db:push --workspace=apps/api
npm run db:seed --workspace=apps/api
```

### Development

```bash
# Start both frontend and backend
npm run dev

# Access:
# - Frontend: http://localhost:5173
# - Backend: http://localhost:3000
# - Prisma Studio: http://localhost:5555
```

### Test Credentials

```
Admin:
  Email: admin@lexora.com
  Password: Admin@123456

Regular User:
  Email: user@lexora.com
  Password: User@123456
```

## Project Structure

```
lexora-saas/
├── apps/
│   ├── api/                 # Backend (Node.js + Express)
│   │   ├── src/
│   │   │   ├── routes/      # API route handlers
│   │   │   ├── services/    # Business logic
│   │   │   ├── middleware/  # Auth middleware
│   │   │   └── utils/       # Utilities
│   │   ├── prisma/          # Database schema
│   │   └── package.json
│   │
│   └── web/                 # Frontend (React + Vite)
│       ├── src/
│       │   ├── pages/       # Page components
│       │   ├── layouts/     # Layout components
│       │   ├── services/    # API client
│       │   ├── store/       # State management
│       │   └── App.tsx
│       └── package.json
│
├── .github/
│   └── workflows/           # CI/CD pipeline
│
├── docker-compose.yml       # Local development
├── Dockerfile               # Production image
├── render.yaml              # Render deployment
└── package.json             # Root workspace
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Login user
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/change-password` - Change password
- `GET /api/users/sessions` - Get active sessions

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service details
- `POST /api/services/:id/use` - Use a service

### Plans
- `GET /api/plans` - List all plans
- `GET /api/plans/subscription/current` - Get current subscription

### Wallet
- `GET /api/wallet` - Get wallet balance
- `GET /api/wallet/transactions` - Get transactions

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/:id/archive` - Archive notification

### Support
- `POST /api/tickets` - Create ticket
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get ticket details
- `POST /api/tickets/:id/reply` - Add reply to ticket

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - List users
- `GET /api/admin/payments` - List payments
- `GET /api/admin/tickets` - List tickets
- `GET /api/admin/audit-logs` - Audit logs

## Deployment

### Using Render

```bash
# Push to GitHub first
git push origin main

# Create render.yaml in root
# Connect GitHub repository to Render
# Automatic deployment on push to main
```

### Using Docker Compose

```bash
docker-compose up
```

### Manual Deployment

```bash
npm run build
npm run start
```

## Environment Variables

### Backend (apps/api/.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/lexora
PORT=3000
NODE_ENV=production
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
SENDGRID_API_KEY=sg-xxxxx
TWILIO_ACCOUNT_SID=AC_xxxxx
TWILIO_AUTH_TOKEN=xxxxx
RAZORPAY_KEY_ID=rzp_xxxxx
RAZORPAY_KEY_SECRET=xxxxx
```

### Frontend (apps/web/.env)
```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Lexora
```

## Scripts

```bash
# Development
npm run dev                          # Start all services
npm run dev --workspace=apps/api    # Start backend only
npm run dev --workspace=apps/web    # Start frontend only

# Building
npm run build                        # Build all apps
npm run build --workspace=apps/api   # Build backend
npm run build --workspace=apps/web   # Build frontend

# Database
npm run db:push --workspace=apps/api        # Apply migrations
npm run db:seed --workspace=apps/api        # Seed database
npm run db:studio --workspace=apps/api      # Open Prisma Studio

# Quality
npm run lint                         # Lint all apps
npm run type-check                   # Type checking
npm run format                       # Format code
npm run test                         # Run tests
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@lexora.com or create an issue on GitHub.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] GraphQL API
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Advanced security features
- [ ] Marketplace for third-party services

---

**Status**: ✅ Production Ready

**Last Updated**: July 27, 2024

**Version**: 1.0.0
