import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.post('/court/:courtId', authMiddleware, (req, res) => {
  res.json({ message: 'Create review' })
})

router.get('/court/:courtId', (req, res) => {
  res.json({ message: 'Get court reviews' })
})

router.put('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Update review' })
})

router.delete('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Delete review' })
})

export default router
