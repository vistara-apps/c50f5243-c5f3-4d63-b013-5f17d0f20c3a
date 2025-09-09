import { Item, Brand, Outfit, User } from '@/types'

// Mock brands data
export const mockBrands: Brand[] = [
  {
    brandId: 'everlane',
    name: 'Everlane',
    sustainabilityInfo: {
      materials: ['organic cotton', 'recycled polyester', 'responsible wool'],
      laborPractices: 'Fair wages, safe working conditions, transparent supply chain',
      environmentalImpact: 'Carbon neutral shipping, renewable energy in facilities',
      certifications: ['B-Corp', 'Fair Trade', 'GOTS'],
    },
    certifications: ['B-Corp', 'Fair Trade', 'GOTS'],
    website: 'https://everlane.com',
    logo: 'https://via.placeholder.com/100x50/22c55e/ffffff?text=Everlane',
    sustainabilityScore: 9,
  },
  {
    brandId: 'patagonia',
    name: 'Patagonia',
    sustainabilityInfo: {
      materials: ['recycled polyester', 'organic cotton', 'hemp'],
      laborPractices: 'Fair Trade Certified, living wages, worker safety',
      environmentalImpact: '1% for the Planet member, carbon neutral by 2025',
      certifications: ['Fair Trade', 'Bluesign', '1% for the Planet'],
    },
    certifications: ['Fair Trade', 'Bluesign', '1% for the Planet'],
    website: 'https://patagonia.com',
    logo: 'https://via.placeholder.com/100x50/1e40af/ffffff?text=Patagonia',
    sustainabilityScore: 10,
  },
  {
    brandId: 'reformation',
    name: 'Reformation',
    sustainabilityInfo: {
      materials: ['deadstock fabrics', 'sustainable viscose', 'recycled materials'],
      laborPractices: 'Fair wages, ethical manufacturing partners',
      environmentalImpact: 'Carbon neutral, water-saving processes',
      certifications: ['Climate Neutral', 'Cradle to Cradle'],
    },
    certifications: ['Climate Neutral', 'Cradle to Cradle'],
    website: 'https://thereformation.com',
    logo: 'https://via.placeholder.com/100x50/ec4899/ffffff?text=Reformation',
    sustainabilityScore: 8,
  },
  {
    brandId: 'eileen-fisher',
    name: 'Eileen Fisher',
    sustainabilityInfo: {
      materials: ['organic linen', 'recycled cashmere', 'sustainable silk'],
      laborPractices: 'Fair wages, women empowerment programs',
      environmentalImpact: 'Circular design, take-back program',
      certifications: ['B-Corp', 'Cradle to Cradle', 'OEKO-TEX'],
    },
    certifications: ['B-Corp', 'Cradle to Cradle', 'OEKO-TEX'],
    website: 'https://eileenfisher.com',
    logo: 'https://via.placeholder.com/100x50/6b7280/ffffff?text=Eileen+Fisher',
    sustainabilityScore: 9,
  },
]

// Mock items data
export const mockItems: Item[] = [
  {
    itemId: 'item-1',
    name: 'Organic Cotton Relaxed Tee',
    description: 'Soft, breathable organic cotton tee with a relaxed fit. Perfect for everyday wear.',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    brandName: 'Everlane',
    price: 32,
    retailerUrl: 'https://everlane.com/products/organic-cotton-tee',
    sustainabilityScore: 9,
    tags: ['organic cotton', 'fair trade', 'carbon neutral'],
    category: 'tops',
    colors: ['white', 'black', 'gray', 'navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    itemId: 'item-2',
    name: 'Recycled Wool Sweater',
    description: 'Cozy sweater made from 100% recycled wool. Timeless design meets sustainability.',
    imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop',
    brandName: 'Patagonia',
    price: 89,
    retailerUrl: 'https://patagonia.com/products/recycled-wool-sweater',
    sustainabilityScore: 10,
    tags: ['recycled wool', 'fair trade', 'renewable energy'],
    category: 'tops',
    colors: ['beige', 'brown', 'green', 'navy'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    itemId: 'item-3',
    name: 'Sustainable Midi Dress',
    description: 'Elegant midi dress made from deadstock fabric. Flattering silhouette for any occasion.',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
    brandName: 'Reformation',
    price: 148,
    retailerUrl: 'https://thereformation.com/products/midi-dress',
    sustainabilityScore: 8,
    tags: ['deadstock fabric', 'water-saving', 'climate neutral'],
    category: 'dresses',
    colors: ['black', 'navy', 'green', 'pink'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    itemId: 'item-4',
    name: 'Organic Linen Pants',
    description: 'Breathable linen pants perfect for warm weather. Relaxed fit with a modern silhouette.',
    imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
    brandName: 'Eileen Fisher',
    price: 178,
    retailerUrl: 'https://eileenfisher.com/products/linen-pants',
    sustainabilityScore: 9,
    tags: ['organic linen', 'ethical labor', 'circular design'],
    category: 'bottoms',
    colors: ['white', 'beige', 'navy', 'black'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    itemId: 'item-5',
    name: 'Recycled Denim Jacket',
    description: 'Classic denim jacket made from recycled cotton. A timeless piece for layering.',
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=500&fit=crop',
    brandName: 'Everlane',
    price: 98,
    retailerUrl: 'https://everlane.com/products/recycled-denim-jacket',
    sustainabilityScore: 8,
    tags: ['recycled cotton', 'water-saving', 'fair trade'],
    category: 'outerwear',
    colors: ['blue', 'black', 'white'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    itemId: 'item-6',
    name: 'Hemp Canvas Sneakers',
    description: 'Comfortable sneakers made from sustainable hemp canvas. Perfect for everyday wear.',
    imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
    brandName: 'Patagonia',
    price: 79,
    retailerUrl: 'https://patagonia.com/products/hemp-sneakers',
    sustainabilityScore: 9,
    tags: ['hemp', 'biodegradable', 'cruelty-free'],
    category: 'shoes',
    colors: ['white', 'beige', 'green'],
    sizes: ['6', '7', '8', '9', '10', '11'],
  },
  {
    itemId: 'item-7',
    name: 'Recycled Polyester Blouse',
    description: 'Elegant blouse made from recycled polyester. Professional yet comfortable.',
    imageUrl: 'https://images.unsplash.com/photo-1564257577-0a3b8c8b7b8e?w=400&h=500&fit=crop',
    brandName: 'Reformation',
    price: 88,
    retailerUrl: 'https://thereformation.com/products/recycled-blouse',
    sustainabilityScore: 7,
    tags: ['recycled polyester', 'water-saving', 'ethical labor'],
    category: 'tops',
    colors: ['white', 'black', 'pink', 'blue'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    itemId: 'item-8',
    name: 'Organic Cotton Cardigan',
    description: 'Soft cardigan made from organic cotton. Perfect for layering in any season.',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=500&fit=crop',
    brandName: 'Eileen Fisher',
    price: 158,
    retailerUrl: 'https://eileenfisher.com/products/organic-cardigan',
    sustainabilityScore: 9,
    tags: ['organic cotton', 'fair trade', 'renewable energy'],
    category: 'tops',
    colors: ['beige', 'gray', 'navy', 'black'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
]

// Mock user data
export const mockUser: User = {
  userId: '12345',
  stylePreferences: ['minimalist', 'classic'],
  ownedItems: ['item-1', 'item-4'],
  likedItems: ['item-2', 'item-3', 'item-5'],
  dislikedItems: [],
  walletAddress: '0x1234567890abcdef',
  profileData: {
    displayName: 'Sarah Chen',
    bio: 'Sustainable fashion enthusiast',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  },
}

// Mock outfits data
export const mockOutfits: Outfit[] = [
  {
    outfitId: 'outfit-1',
    name: 'Casual Weekend',
    items: [mockItems[0], mockItems[3], mockItems[5]], // Tee, Linen Pants, Sneakers
    occasion: 'casual',
    season: 'summer',
    createdAt: new Date('2024-01-15'),
    userId: '12345',
    isPublic: true,
    likes: 24,
  },
  {
    outfitId: 'outfit-2',
    name: 'Work Ready',
    items: [mockItems[6], mockItems[3], mockItems[4]], // Blouse, Linen Pants, Denim Jacket
    occasion: 'work',
    season: 'spring',
    createdAt: new Date('2024-01-20'),
    userId: '12345',
    isPublic: true,
    likes: 18,
  },
  {
    outfitId: 'outfit-3',
    name: 'Date Night',
    items: [mockItems[2], mockItems[7]], // Midi Dress, Cardigan
    occasion: 'date',
    season: 'fall',
    createdAt: new Date('2024-01-25'),
    userId: '12345',
    isPublic: false,
    likes: 0,
  },
]

// Mock style quiz questions
export const mockStyleQuizQuestions = [
  {
    id: 'q1',
    question: 'Which aesthetic appeals to you most?',
    options: [
      { id: 'minimalist', label: 'Clean & Simple', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop' },
      { id: 'bohemian', label: 'Artistic & Flowing', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=200&h=200&fit=crop' },
      { id: 'streetwear', label: 'Urban & Bold', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop' },
      { id: 'classic', label: 'Timeless & Elegant', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&h=200&fit=crop' },
    ],
  },
  {
    id: 'q2',
    question: 'What colors do you gravitate towards?',
    options: [
      { id: 'neutral', label: 'Neutrals (Black, White, Beige)', colors: ['#000000', '#FFFFFF', '#F5F5DC'] },
      { id: 'earth', label: 'Earth Tones (Brown, Green, Orange)', colors: ['#92400E', '#10B981', '#F97316'] },
      { id: 'bold', label: 'Bold Colors (Red, Blue, Purple)', colors: ['#EF4444', '#3B82F6', '#8B5CF6'] },
      { id: 'pastels', label: 'Soft Pastels (Pink, Lavender, Mint)', colors: ['#F8BBD9', '#E9D5FF', '#A7F3D0'] },
    ],
  },
  {
    id: 'q3',
    question: 'How important is sustainability to you?',
    options: [
      { id: 'very', label: 'Very Important - I only buy sustainable brands' },
      { id: 'important', label: 'Important - I prefer sustainable options when available' },
      { id: 'somewhat', label: 'Somewhat - I consider it but it\'s not a dealbreaker' },
      { id: 'not-much', label: 'Not much - Style and price are more important' },
    ],
  },
  {
    id: 'q4',
    question: 'What\'s your typical budget for a single clothing item?',
    options: [
      { id: 'budget', label: 'Under $50' },
      { id: 'mid', label: '$50 - $150' },
      { id: 'premium', label: '$150 - $300' },
      { id: 'luxury', label: 'Over $300' },
    ],
  },
]

// Function to get personalized items based on user preferences
export function getPersonalizedItems(user: User, allItems: Item[] = mockItems): Item[] {
  return allItems
    .filter(item => !user.dislikedItems.includes(item.itemId))
    .sort((a, b) => {
      // Prioritize items that match user's style preferences
      const aMatches = user.stylePreferences.some(pref => 
        a.tags.some(tag => tag.toLowerCase().includes(pref.toLowerCase()))
      )
      const bMatches = user.stylePreferences.some(pref => 
        b.tags.some(tag => tag.toLowerCase().includes(pref.toLowerCase()))
      )
      
      if (aMatches && !bMatches) return -1
      if (!aMatches && bMatches) return 1
      
      // Then by sustainability score
      return b.sustainabilityScore - a.sustainabilityScore
    })
}

// Function to generate outfit suggestions
export function generateOutfitSuggestions(
  occasion: string,
  ownedItems: string[],
  stylePreferences: string[],
  allItems: Item[] = mockItems
): Item[] {
  // Filter items by style preferences and occasion appropriateness
  const suitableItems = allItems.filter(item => {
    const matchesStyle = stylePreferences.some(pref => 
      item.tags.some(tag => tag.toLowerCase().includes(pref.toLowerCase()))
    )
    
    // Simple occasion matching logic
    const occasionMatch = 
      (occasion === 'casual' && ['tops', 'bottoms', 'shoes'].includes(item.category)) ||
      (occasion === 'work' && ['tops', 'bottoms', 'outerwear', 'shoes'].includes(item.category)) ||
      (occasion === 'formal' && ['dresses', 'tops', 'bottoms', 'shoes'].includes(item.category)) ||
      (occasion === 'party' && ['dresses', 'tops', 'shoes'].includes(item.category))
    
    return matchesStyle && occasionMatch
  })
  
  // Try to include owned items
  const ownedSuitableItems = suitableItems.filter(item => ownedItems.includes(item.itemId))
  const newSuitableItems = suitableItems.filter(item => !ownedItems.includes(item.itemId))
  
  // Build outfit with mix of owned and new items
  const outfit: Item[] = []
  
  // Add some owned items if available
  if (ownedSuitableItems.length > 0) {
    outfit.push(...ownedSuitableItems.slice(0, 2))
  }
  
  // Fill remaining slots with new items
  const remainingSlots = 3 - outfit.length
  if (remainingSlots > 0) {
    outfit.push(...newSuitableItems.slice(0, remainingSlots))
  }
  
  return outfit
}
