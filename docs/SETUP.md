# Setup Guide - Play Court PH

## Prerequisites
- Node.js 18 or higher
- MongoDB 5.0 or higher
- npm or yarn
- Git

## Environment Setup

### 1. Clone Repository
```bash
git clone https://github.com/xiaomipadsex/play-court-ph.git
cd play-court-ph
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

**Backend .env:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/play-court-ph
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_key

# Payment Gateways
GCASH_API_KEY=your_gcash_key
MAYA_API_KEY=your_maya_key
STRIPE_SECRET_KEY=your_stripe_key

# Email & SMS
SMTP_HOST=your_smtp_host
SMTP_USER=your_email
SMTP_PASS=your_password
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE=your_twilio_phone

# AWS S3
AWS_ACCESS_KEY=your_aws_key
AWS_SECRET_KEY=your_aws_secret
AWS_S3_BUCKET=your_bucket_name
AWS_REGION=ap-southeast-1

# Firebase
FIREBASE_PROJECT_ID=your_firebase_project
FIREBASE_PRIVATE_KEY=your_firebase_key
FIREBASE_CLIENT_EMAIL=your_firebase_email
```

```bash
# Start backend
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Create .env file
cp .env.example .env
```

**Frontend .env:**
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
VITE_FIREBASE_CONFIG={...}
```

```bash
# Start frontend
npm run dev
```

### 4. Admin Dashboard Setup

```bash
cd admin
npm install

# Create .env file
cp .env.example .env
```

```bash
# Start admin
npm run dev
```

## Database Setup

### MongoDB Collections

```bash
# Connect to MongoDB
mongosh

# Create database
use play-court-ph

# Create collections with validation
db.createCollection("users")
db.createCollection("venues")
db.createCollection("courts")
db.createCollection("bookings")
db.createCollection("payments")
db.createCollection("reviews")
db.createCollection("amenities")
db.createCollection("sports")
db.createCollection("notifications")
```

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Admin:**
```bash
cd admin
npm run dev
```

### Access URLs
- Frontend: http://localhost:5173
- Admin: http://localhost:5174
- API: http://localhost:5000
- API Docs: http://localhost:5000/api/docs

## Docker Setup (Optional)

```bash
# Build and run with Docker Compose
docker-compose up -d
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in .env
- Verify network accessibility

### Port Already in Use
- Change port in .env
- Or kill existing process: `lsof -ti:5000 | xargs kill -9`

### Module Not Found
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version`

## Next Steps
1. Read API Documentation
2. Setup Payment Gateways
3. Configure Email/SMS Services
4. Deploy to Staging
