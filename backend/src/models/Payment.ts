import { Schema, model, Types } from 'mongoose'

interface IPayment {
  bookingId: Types.ObjectId
  amount: number
  method: 'gcash' | 'maya' | 'card'
  status: 'pending' | 'completed' | 'failed'
  transactionId?: string
  createdAt: Date
  updatedAt: Date
}

const paymentSchema = new Schema<IPayment>(
  {
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    method: {
      type: String,
      enum: ['gcash', 'maya', 'card'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending',
    },
    transactionId: String,
  },
  { timestamps: true }
)

export const Payment = model<IPayment>('Payment', paymentSchema)
