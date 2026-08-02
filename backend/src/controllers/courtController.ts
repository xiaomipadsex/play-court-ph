import { Request, Response } from 'express'
import { Court } from '../models/Court'
import { Booking } from '../models/Booking'

export const courtController = {
  getAllCourts: async (req: Request, res: Response) => {
    try {
      const courts = await Court.find().populate('venueId')
      res.json(courts)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  getCourtById: async (req: Request, res: Response) => {
    try {
      const court = await Court.findById(req.params.id).populate('venueId')
      if (!court) {
        return res.status(404).json({ error: 'Court not found' })
      }
      res.json(court)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  searchCourts: async (req: Request, res: Response) => {
    try {
      const { q, sport, city } = req.query
      const query: any = {}

      if (q) query.name = { $regex: q, $options: 'i' }
      if (sport) query.sport = sport

      const courts = await Court.find(query).populate('venueId')
      res.json(courts)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  getCourtAvailability: async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const { date } = req.query

      const bookings = await Booking.find({
        courtId: id,
        date: new Date(date as string),
      })

      res.json({
        courtId: id,
        date,
        bookings,
      })
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },
}
