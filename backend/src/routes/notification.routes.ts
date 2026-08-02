import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.get('/', authMiddleware, (req, res) => {
  res.json({ message: 'Get notifications' })
})

router.put('/:id/read', authMiddleware, (req, res) => {
  res.json({ message: 'Mark notification as read' })
})

export default router
