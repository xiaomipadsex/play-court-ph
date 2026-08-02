import { Schema, model, Types } from 'mongoose'

interface IVenue {
  name: string
  description: string
  ownerId: Types.ObjectId
  location: {
    address: string
    city: string
    latitude: number
    longitude: number
  }
  amenities: string[]
  operatingHours: {
    open: string
    close: string
  }
  isApproved: boolean
  createdAt: Date
  updatedAt: Date
}

const venueSchema = new Schema<IVenue>(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    location: {
      address: String,
      city: String,
      latitude: Number,
      longitude: Number,
    },
    amenities: [String],
    operatingHours: {
      open: String,
      close: String,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

export const Venue = model<IVenue>('Venue', venueSchema)
