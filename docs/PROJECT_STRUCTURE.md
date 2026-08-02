# Project Structure - Play Court PH

## Directory Layout

```
play-court-ph/
│
├── frontend/                      # React Web App & PWA
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   │   ├── Common/
│   │   │   ├── Auth/
│   │   │   ├── Home/
│   │   │   ├── Search/
│   │   │   ├── Court/
│   │   │   ├── Booking/
│   │   │   ├── Payment/
│   │   │   ├── Profile/
│   │   │   └── Notifications/
│   │   ├── pages/                # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Search.tsx
│   │   │   ├── CourtDetails.tsx
│   │   │   ├── Booking.tsx
│   │   │   ├── Payment.tsx
│   │   │   ├── BookingHistory.tsx
│   │   │   ├── Reviews.tsx
│   │   │   ├── Profile.tsx
│   │   │   └── Favorites.tsx
│   │   ├── store/                # Redux state management
│   │   │   ├── slices/
│   │   │   ├── hooks.ts
│   │   │   └── store.ts
│   │   ├── services/             # API services
│   │   │   ├── auth.service.ts
│   │   │   ├── court.service.ts
│   │   │   ├── booking.service.ts
│   │   │   ├── payment.service.ts
│   │   │   └── notification.service.ts
│   │   ├── hooks/                # Custom React hooks
│   │   ├── utils/                # Utility functions
│   │   ├── styles/               # Global styles
│   │   ├── types/                # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/                   # Static assets
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── tailwind.config.js
│
├── backend/                       # Node.js/Express API
│   ├── src/
│   │   ├── models/               # MongoDB schemas
│   │   │   ├── User.ts
│   │   │   ├── Venue.ts
│   │   │   ├── Court.ts
│   │   │   ├── Booking.ts
│   │   │   ├── Payment.ts
│   │   │   ├── Review.ts
│   │   │   ├── Amenity.ts
│   │   │   └── Notification.ts
│   │   ├── routes/               # API routes
│   │   │   ├── auth.routes.ts
│   │   │   ├── user.routes.ts
│   │   │   ├── venue.routes.ts
│   │   │   ├── court.routes.ts
│   │   │   ├── booking.routes.ts
│   │   │   ├── payment.routes.ts
│   │   │   ├── review.routes.ts
│   │   │   └── notification.routes.ts
│   │   ├── controllers/          # Route controllers
│   │   │   ├── authController.ts
│   │   │   ├── userController.ts
│   │   │   ├── venueController.ts
│   │   │   ├── courtController.ts
│   │   │   ├── bookingController.ts
│   │   │   ├── paymentController.ts
│   │   │   ├── reviewController.ts
│   │   │   └── notificationController.ts
│   │   ├── middleware/           # Express middleware
│   │   │   ├── auth.middleware.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── validation.ts
│   │   ├── services/             # Business logic
│   │   │   ├── auth.service.ts
│   │   │   ├── booking.service.ts
│   │   │   ├── payment.service.ts
│   │   │   ├── email.service.ts
│   │   │   ├── sms.service.ts
│   │   │   ├── storage.service.ts
│   │   │   └── notification.service.ts
│   │   ├── utils/                # Utility functions
│   │   ├── config/               # Configuration files
│   │   ├── types/                # TypeScript types
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── server.ts
│
├── admin/                         # Admin Dashboard
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── services/
│   │   ├── types/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── docs/                          # Documentation
│   ├── SETUP.md
│   ├── API.md
│   ├── DATABASE.md
│   ├── DEPLOYMENT.md
│   ├── ARCHITECTURE.md
│   └── PROJECT_STRUCTURE.md
│
├── .gitignore
├── docker-compose.yml
├── README.md
└── CONTRIBUTING.md
```

## Key Directories Explained

### Frontend (`frontend/`)
- **components/**: Reusable UI components organized by feature
- **pages/**: Full-page components (routes)
- **store/**: Redux state management
- **services/**: API client services
- **hooks/**: Custom React hooks
- **utils/**: Helper functions, validators, formatters
- **types/**: TypeScript interfaces and types
- **styles/**: Global CSS and TailwindCSS configuration

### Backend (`backend/`)
- **models/**: MongoDB schema definitions
- **routes/**: API endpoint definitions
- **controllers/**: Request handling logic
- **middleware/**: Request processing middleware
- **services/**: Core business logic
- **utils/**: Helper functions and validators
- **config/**: Environment and database configuration

### Admin (`admin/`)
- Similar structure to frontend
- Focused on administrative features
- User management, venue approval, analytics

### Docs (`docs/`)
- Setup and installation guides
- API documentation
- Database schema
- Deployment instructions
- Architecture decisions

## Module Responsibilities

### Auth Module
- User registration and login
- JWT token management
- Password reset
- Social login integration

### Venue Module
- Venue CRUD operations
- Venue owner management
- Venue verification and approval

### Court Module
- Court CRUD operations
- Court images and gallery
- Court amenities management

### Booking Module
- Real-time calendar
- Booking creation and management
- Booking cancellation
- Booking history

### Payment Module
- Payment processing
- Multiple payment gateway integration
- Invoice generation
- Payment history

### Review Module
- Rating submission
- Review management
- Review moderation

### Notification Module
- Push notifications
- Email notifications
- SMS notifications
- In-app notifications

## Data Flow

```
User Browser (Frontend)
       ↓
   API Routes (Backend)
       ↓
   Controllers
       ↓
   Services (Business Logic)
       ↓
   Models (MongoDB)
       ↓
   External Services (Payment, Email, SMS)
```
