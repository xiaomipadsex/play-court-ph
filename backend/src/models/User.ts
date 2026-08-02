import { Schema, model } from 'mongoose'

interface IUser {
  email: string
  password: string
  name: string
  phone?: string
  avatar?: string
  role: 'user' | 'venue_owner' | 'admin'
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    phone: String,
    avatar: String,
    role: {
      type: String,
      enum: ['user', 'venue_owner', 'admin'],
      default: 'user',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

export const User = model<IUser>('User', userSchema)
