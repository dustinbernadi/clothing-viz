import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

const defaultClothing = [
  { id: 'shirt', type: 'shirt', enabled: false, color: '#000000' },
  { id: 'pants', type: 'pants', enabled: false, color: '#000000' },
  { id: 'dress', type: 'dress', enabled: false, color: '#000000' },
]

const STORAGE_KEY = 'clothing-viz-items'

export function useClothingState() {
  const [items, setItems] = useLocalStorage(STORAGE_KEY, defaultClothing)

  const toggleItem = useCallback((id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    )
  }, [setItems])

  const setColor = useCallback((id, color) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, color } : item
      )
    )
  }, [setItems])

  const reset = useCallback(() => {
    setItems(defaultClothing)
  }, [setItems])

  return { items, toggleItem, setColor, reset }
}
