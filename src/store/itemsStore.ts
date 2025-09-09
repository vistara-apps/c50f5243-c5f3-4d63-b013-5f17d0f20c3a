import { create } from 'zustand'
import { ItemsState, Item } from '@/types'
import { filterItems } from '@/lib/utils'

export const useItemsStore = create<ItemsState>((set, get) => ({
  items: [],
  filteredItems: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  hasMore: true,
  filters: {
    categories: [],
    priceRange: [0, 1000],
    sustainabilityScore: 0,
    brands: [],
    tags: [],
  },

  setItems: (items: Item[]) => {
    const { filters } = get()
    const filteredItems = filterItems(items, filters)
    set({ 
      items, 
      filteredItems,
      currentPage: 1,
      hasMore: items.length > 20,
      error: null 
    })
  },

  addItems: (newItems: Item[]) => {
    const { items, filters, currentPage } = get()
    const allItems = [...items, ...newItems]
    const filteredItems = filterItems(allItems, filters)
    set({ 
      items: allItems, 
      filteredItems,
      currentPage: currentPage + 1,
      hasMore: newItems.length === 20, // Assuming 20 items per page
    })
  },

  setFilters: (newFilters: Partial<ItemsState['filters']>) => {
    const { items, filters } = get()
    const updatedFilters = { ...filters, ...newFilters }
    const filteredItems = filterItems(items, updatedFilters)
    
    set({ 
      filters: updatedFilters, 
      filteredItems,
      currentPage: 1,
      hasMore: true,
    })
  },

  clearFilters: () => {
    const { items } = get()
    const defaultFilters = {
      categories: [],
      priceRange: [0, 1000] as [number, number],
      sustainabilityScore: 0,
      brands: [],
      tags: [],
    }
    
    set({ 
      filters: defaultFilters, 
      filteredItems: items,
      currentPage: 1,
      hasMore: true,
    })
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading })
  },

  setError: (error: string | null) => {
    set({ error, isLoading: false })
  },
}))
