import { Schema, model, Types } from 'mongoose'

interface ICourt {
  venueId: Types.ObjectId
  name: string
  sport: string
  images: string[]
  pricePerHour: number
  capacity: number
  amenities: string[]
  createdAt: Date
  updatedAt: Date
}

const courtSchema = new Schema<ICourt>(
  {
    venueId: {
      type: Schema.Types.ObjectId,
      ref: 'Venue',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    sport: {
      type: String,
      required: true,
      enum: ['Pickleball', 'Badminton', 'Table Tennis', 'Lawn Tennis', 'Basketball', 'Volleyball'],
    },
    images: [String],
    pricePerHour: {
      type: Number,
      required: true,
    },
    capacity: Number,
    amenities: [String],
  },
  { timestamps: true }
)

export const Court = model<ICourt>('Court', courtSchema)
