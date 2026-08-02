import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User'

export const authController = {
  register: async (req: Request, res: Response) => {
    try {
      const { email, password, name } = req.body

      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ error: 'Email already registered' })
      }

      const hashedPassword = await bcrypt.hash(password, 10)
      const user = await User.create({
        email,
        password: hashedPassword,
        name,
      })

      res.status(201).json({
        message: 'User registered successfully',
        userId: user._id,
      })
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body

      const user = await User.findOne({ email })
      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }

      const isValidPassword = await bcrypt.compare(password, user.password)
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }

      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      )

      res.json({
        token,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
        },
      })
    } catch (error: any) {
      res.status(500).json({ error: error.message })
    }
  },
}
