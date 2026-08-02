import { Router } from 'express'
import { bookingController } from '../controllers/bookingController'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.post('/', authMiddleware, bookingController.createBooking)
router.get('/my-bookings', authMiddleware, bookingController.getMyBookings)
router.get('/:id', authMiddleware, bookingController.getBookingById)
router.delete('/:id', authMiddleware, bookingController.cancelBooking)

export default router
