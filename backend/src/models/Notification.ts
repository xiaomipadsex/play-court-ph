import { Schema, model, Types } from 'mongoose'

interface INotification {
  userId: Types.ObjectId
  type: 'booking' | 'payment' | 'review' | 'system'
  title: string
  message: string
  read: boolean
  createdAt: Date
}

const notificationSchema = new Schema<INotification>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['booking', 'payment', 'review', 'system'],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

export const Notification = model<INotification>('Notification', notificationSchema)
