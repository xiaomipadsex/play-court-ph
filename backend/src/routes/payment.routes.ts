import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.post('/:bookingId/initiate', authMiddleware, (req, res) => {
  res.json({ message: 'Initiate payment' })
})

router.post('/:paymentId/verify', authMiddleware, (req, res) => {
  res.json({ message: 'Verify payment' })
})

router.get('/history', authMiddleware, (req, res) => {
  res.json({ message: 'Get payment history' })
})

router.post('/:paymentId/upload-receipt', authMiddleware, (req, res) => {
  res.json({ message: 'Upload receipt' })
})

export default router
