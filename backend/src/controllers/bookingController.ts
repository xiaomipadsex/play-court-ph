import { Request, Response } from 'express'
import { Booking } from '../models/Booking'
import { Court } from '../models/Court'

export const bookingController = {
  createBooking: async (req: Request, res: Response) => {
    try {
      const { courtId, date, startTime, endTime } = req.body
      const userId = (req as any).userId

      const court = await Court.findById(courtId)
      if (!court) {
        return res.status(404).json({ error: 'Court not found' })
      }

      const totalPrice = court.pricePerHour * 1 // Calculate based on duration

      const booking = await Booking.create({
        courtId,
        userId,
        date,
        startTime,
        endTime,
        totalPrice,
      })

      res.status(201).json(booking)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  getMyBookings: async (req: Request, res: Response) => {
    try {
      const userId = (req as any).userId
      const bookings = await Booking.find({ userId }).populate('courtId')
      res.json(bookings)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  getBookingById: async (req: Request, res: Response) => {
    try {
      const booking = await Booking.findById(req.params.id).populate('courtId')
      if (!booking) {
        return res.status(404).json({ error: 'Booking not found' })
      }
      res.json(booking)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  cancelBooking: async (req: Request, res: Response) => {
    try {
      const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        { status: 'cancelled' },
        { new: true }
      )
      res.json(booking)
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },
}
