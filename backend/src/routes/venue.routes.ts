import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.post('/', authMiddleware, (req, res) => {
  res.json({ message: 'Create venue' })
})

router.get('/', (req, res) => {
  res.json({ message: 'Get all venues' })
})

router.get('/:id', (req, res) => {
  res.json({ message: 'Get venue by ID' })
})

router.put('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Update venue' })
})

export default router
