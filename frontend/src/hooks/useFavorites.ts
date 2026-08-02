import { useState } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  const addFavorite = (courtId: string) => {
    setFavorites((prev) => {
      const updated = [...new Set([...prev, courtId])]
      localStorage.setItem('favorites', JSON.stringify(updated))
      return updated
    })
  }

  const removeFavorite = (courtId: string) => {
    setFavorites((prev) => {
      const updated = prev.filter((id) => id !== courtId)
      localStorage.setItem('favorites', JSON.stringify(updated))
      return updated
    })
  }

  const isFavorite = (courtId: string) => favorites.includes(courtId)

  return { favorites, addFavorite, removeFavorite, isFavorite }
}
