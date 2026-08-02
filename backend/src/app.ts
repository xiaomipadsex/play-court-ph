import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import 'express-async-errors'
import dotenv from 'dotenv'

dotenv.config()

const app: Express = express()

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', require('./routes/auth.routes.ts').default)
app.use('/api/users', require('./routes/user.routes.ts').default)
app.use('/api/venues', require('./routes/venue.routes.ts').default)
app.use('/api/courts', require('./routes/court.routes.ts').default)
app.use('/api/bookings', require('./routes/booking.routes.ts').default)
app.use('/api/payments', require('./routes/payment.routes.ts').default)
app.use('/api/reviews', require('./routes/review.routes.ts').default)
app.use('/api/notifications', require('./routes/notification.routes.ts').default)

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  })
})

export default app
