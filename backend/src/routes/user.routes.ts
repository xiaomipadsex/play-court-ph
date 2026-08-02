import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.get('/me', authMiddleware, (req, res) => {
  res.json({ message: 'Get current user' })
})

router.put('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Update user' })
})

export default router
