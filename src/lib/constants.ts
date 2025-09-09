// Design system constants based on specifications
export const DESIGN_TOKENS = {
  colors: {
    bg: 'hsla(0, 0%, 98%, 1)',
    accent: 'hsl(190, 50%, 55%)',
    primary: 'hsl(142, 70%, 45%)',
    surface: 'hsla(0, 0%, 100%, 1)',
    textPrimary: 'hsla(200, 15%, 15%, 1)',
    textSecondary: 'hsla(200, 15%, 35%, 1)',
  },
  radius: {
    lg: '18px',
    md: '12px',
    sm: '8px',
  },
  spacing: {
    sm: '8px',
    md: '12px',
    lg: '20px',
  },
  shadows: {
    card: '0 4px 12px hsla(0, 0%, 0%, 0.05)',
  },
  typography: {
    body: 'text-base font-normal leading-6',
    display: 'text-2xl font-semibold',
  },
  motion: {
    easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)',
    duration: {
      base: 200,
      fast: 100,
    },
  },
} as const

// Style preferences options
export const STYLE_PREFERENCES = [
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Clean lines, neutral colors, simple silhouettes',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop',
    tags: ['minimal', 'clean', 'neutral', 'simple'],
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    description: 'Flowing fabrics, earthy tones, artistic patterns',
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop',
    tags: ['boho', 'flowing', 'earthy', 'artistic', 'patterns'],
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    description: 'Urban style, bold graphics, comfortable fits',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=300&fit=crop',
    tags: ['urban', 'bold', 'graphics', 'comfortable', 'casual'],
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Timeless pieces, quality fabrics, elegant cuts',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=300&fit=crop',
    tags: ['timeless', 'quality', 'elegant', 'sophisticated'],
  },
  {
    id: 'romantic',
    name: 'Romantic',
    description: 'Soft textures, feminine details, delicate colors',
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop',
    tags: ['soft', 'feminine', 'delicate', 'romantic', 'flowing'],
  },
  {
    id: 'edgy',
    name: 'Edgy',
    description: 'Bold cuts, dark colors, statement pieces',
    imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=300&fit=crop',
    tags: ['bold', 'dark', 'statement', 'edgy', 'modern'],
  },
] as const

// Categories
export const CATEGORIES = [
  { id: 'tops', name: 'Tops', icon: '👕' },
  { id: 'bottoms', name: 'Bottoms', icon: '👖' },
  { id: 'dresses', name: 'Dresses', icon: '👗' },
  { id: 'outerwear', name: 'Outerwear', icon: '🧥' },
  { id: 'accessories', name: 'Accessories', icon: '👜' },
  { id: 'shoes', name: 'Shoes', icon: '👟' },
] as const

// Sustainability tags
export const SUSTAINABILITY_TAGS = [
  'organic cotton',
  'recycled polyester',
  'fair trade',
  'carbon neutral',
  'water-saving',
  'biodegradable',
  'cruelty-free',
  'locally sourced',
  'renewable energy',
  'zero waste',
  'ethical labor',
  'sustainable packaging',
] as const

// Colors
export const COLORS = [
  { name: 'Black', value: '#000000' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'Gray', value: '#6B7280' },
  { name: 'Navy', value: '#1E3A8A' },
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Green', value: '#10B981' },
  { name: 'Red', value: '#EF4444' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Purple', value: '#8B5CF6' },
  { name: 'Yellow', value: '#F59E0B' },
  { name: 'Brown', value: '#92400E' },
  { name: 'Beige', value: '#F5F5DC' },
] as const

// Sizes
export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const

// Occasions
export const OCCASIONS = [
  'casual',
  'work',
  'formal',
  'party',
  'date',
  'travel',
  'workout',
  'weekend',
  'special event',
] as const

// Seasons
export const SEASONS = ['spring', 'summer', 'fall', 'winter', 'all-season'] as const

// Price ranges
export const PRICE_RANGES = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 - $500', min: 200, max: 500 },
  { label: 'Over $500', min: 500, max: Infinity },
] as const

// Sustainability score ranges
export const SUSTAINABILITY_RANGES = [
  { label: 'Excellent (8-10)', min: 8, max: 10, color: 'text-green-600' },
  { label: 'Good (6-7)', min: 6, max: 7, color: 'text-eco-primary' },
  { label: 'Fair (4-5)', min: 4, max: 5, color: 'text-yellow-600' },
  { label: 'Poor (1-3)', min: 1, max: 3, color: 'text-red-600' },
] as const

// API endpoints (mock for now)
export const API_ENDPOINTS = {
  items: '/api/items',
  brands: '/api/brands',
  outfits: '/api/outfits',
  user: '/api/user',
  styleQuiz: '/api/style-quiz',
  generateOutfit: '/api/generate-outfit',
  farcaster: '/api/farcaster',
  payments: '/api/payments',
} as const

// Micro-transaction pricing
export const PRICING = {
  outfitGeneration: 50, // $0.50 in cents
  stylingSession: 200, // $2.00 in cents
  premiumFeatures: 100, // $1.00 in cents
} as const

// Frame configuration
export const FRAME_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
  imageSize: { width: 1200, height: 630 },
  maxButtons: 4,
  defaultImage: '/images/ecostyle-frame.png',
} as const

// Local storage keys
export const STORAGE_KEYS = {
  user: 'ecostyle_user',
  stylePreferences: 'ecostyle_style_preferences',
  likedItems: 'ecostyle_liked_items',
  ownedItems: 'ecostyle_owned_items',
  outfits: 'ecostyle_outfits',
  onboardingComplete: 'ecostyle_onboarding_complete',
} as const

// Error messages
export const ERROR_MESSAGES = {
  generic: 'Something went wrong. Please try again.',
  network: 'Network error. Please check your connection.',
  notFound: 'Item not found.',
  unauthorized: 'Please connect your Farcaster account.',
  paymentFailed: 'Payment failed. Please try again.',
  outfitGenerationFailed: 'Failed to generate outfit. Please try again.',
} as const

// Success messages
export const SUCCESS_MESSAGES = {
  itemLiked: 'Item added to your likes!',
  itemDisliked: 'Item removed from your feed.',
  outfitSaved: 'Outfit saved successfully!',
  outfitGenerated: 'New outfit generated!',
  profileUpdated: 'Profile updated successfully!',
  paymentSuccess: 'Payment completed successfully!',
} as const

// Feature flags
export const FEATURES = {
  outfitGeneration: true,
  payments: true,
  socialSharing: true,
  brandTransparency: true,
  personalizedFeed: true,
  ownedItemsIntegration: true,
} as const
