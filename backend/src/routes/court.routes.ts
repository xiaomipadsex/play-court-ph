import { Router } from 'express'
import { courtController } from '../controllers/courtController'
import { authMiddleware } from '../middleware/auth.middleware'

const router = Router()

router.get('/', courtController.getAllCourts)
router.get('/search', courtController.searchCourts)
router.get('/:id', courtController.getCourtById)
router.get('/:id/availability', courtController.getCourtAvailability)

router.post('/', authMiddleware, (req, res) => {
  res.json({ message: 'Create court' })
})

router.put('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Update court' })
})

export default router
