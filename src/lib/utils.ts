import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format price for display
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price)
}

// Format sustainability score
export function formatSustainabilityScore(score: number): string {
  if (score >= 8) return 'Excellent'
  if (score >= 6) return 'Good'
  if (score >= 4) return 'Fair'
  return 'Poor'
}

// Get sustainability score color
export function getSustainabilityScoreColor(score: number): string {
  if (score >= 8) return 'text-green-600'
  if (score >= 6) return 'text-eco-primary'
  if (score >= 4) return 'text-yellow-600'
  return 'text-red-600'
}

// Truncate text with ellipsis
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

// Generate unique ID
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Check if item matches style preferences
export function matchesStylePreferences(
  itemTags: string[],
  userPreferences: string[]
): boolean {
  return userPreferences.some(pref => 
    itemTags.some(tag => 
      tag.toLowerCase().includes(pref.toLowerCase()) ||
      pref.toLowerCase().includes(tag.toLowerCase())
    )
  )
}

// Calculate outfit sustainability score
export function calculateOutfitSustainabilityScore(items: { sustainabilityScore: number }[]): number {
  if (items.length === 0) return 0
  const total = items.reduce((sum, item) => sum + item.sustainabilityScore, 0)
  return Math.round(total / items.length)
}

// Format date for display
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date)
}

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Get color from hex/name
export function getColorValue(color: string): string {
  const colorMap: Record<string, string> = {
    black: '#000000',
    white: '#FFFFFF',
    red: '#EF4444',
    blue: '#3B82F6',
    green: '#10B981',
    yellow: '#F59E0B',
    purple: '#8B5CF6',
    pink: '#EC4899',
    gray: '#6B7280',
    brown: '#92400E',
    navy: '#1E3A8A',
    beige: '#F5F5DC',
  }
  
  return colorMap[color.toLowerCase()] || color
}

// Filter items by multiple criteria
export function filterItems(
  items: any[],
  filters: {
    categories?: string[]
    priceRange?: [number, number]
    sustainabilityScore?: number
    brands?: string[]
    tags?: string[]
    searchQuery?: string
  }
) {
  return items.filter(item => {
    // Category filter
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(item.category)) return false
    }
    
    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange
      if (item.price < min || item.price > max) return false
    }
    
    // Sustainability score filter
    if (filters.sustainabilityScore) {
      if (item.sustainabilityScore < filters.sustainabilityScore) return false
    }
    
    // Brand filter
    if (filters.brands && filters.brands.length > 0) {
      if (!filters.brands.includes(item.brandName)) return false
    }
    
    // Tags filter
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => 
        item.tags.some((itemTag: string) => 
          itemTag.toLowerCase().includes(tag.toLowerCase())
        )
      )
      if (!hasMatchingTag) return false
    }
    
    // Search query filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      const searchableText = `${item.name} ${item.description} ${item.brandName} ${item.tags.join(' ')}`.toLowerCase()
      if (!searchableText.includes(query)) return false
    }
    
    return true
  })
}

// Sort items by various criteria
export function sortItems(items: any[], sortBy: 'price' | 'sustainability' | 'name' | 'newest', order: 'asc' | 'desc' = 'asc') {
  return [...items].sort((a, b) => {
    let comparison = 0
    
    switch (sortBy) {
      case 'price':
        comparison = a.price - b.price
        break
      case 'sustainability':
        comparison = a.sustainabilityScore - b.sustainabilityScore
        break
      case 'name':
        comparison = a.name.localeCompare(b.name)
        break
      case 'newest':
        comparison = new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        break
    }
    
    return order === 'desc' ? -comparison : comparison
  })
}

// Local storage helpers
export const storage = {
  get: <T>(key: string): T | null => {
    if (typeof window === 'undefined') return null
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch {
      return null
    }
  },
  
  set: <T>(key: string, value: T): void => {
    if (typeof window === 'undefined') return
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Handle storage errors silently
    }
  },
  
  remove: (key: string): void => {
    if (typeof window === 'undefined') return
    try {
      localStorage.removeItem(key)
    } catch {
      // Handle storage errors silently
    }
  }
}
