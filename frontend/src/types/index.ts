export interface User {
  id: string
  email: string
  name: string
  phone?: string
  avatar?: string
  role: 'user' | 'venue_owner' | 'admin'
  createdAt: Date
}

export interface Venue {
  id: string
  name: string
  description: string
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
  ownerId: string
  createdAt: Date
}

export interface Court {
  id: string
  venueId: string
  name: string
  sport: string
  images: string[]
  pricePerHour: number
  capacity: number
  amenities: string[]
  createdAt: Date
}

export interface Booking {
  id: string
  courtId: string
  userId: string
  date: Date
  startTime: string
  endTime: string
  totalPrice: number
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  createdAt: Date
}

export interface Payment {
  id: string
  bookingId: string
  amount: number
  method: 'gcash' | 'maya' | 'card'
  status: 'pending' | 'completed' | 'failed'
  transactionId?: string
  createdAt: Date
}

export interface Review {
  id: string
  courtId: string
  userId: string
  rating: number
  comment: string
  createdAt: Date
}
