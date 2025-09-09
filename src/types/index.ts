// Core data model types based on specifications

export interface User {
  userId: string; // Farcaster FID
  stylePreferences: string[]; // e.g., ['minimalist', 'casual']
  ownedItems: string[]; // array of item IDs
  likedItems: string[]; // array of item IDs
  dislikedItems: string[]; // array of item IDs
  walletAddress?: string;
  profileData?: {
    displayName?: string;
    bio?: string;
    avatar?: string;
  };
}

export interface Item {
  itemId: string;
  name: string;
  description: string;
  imageUrl: string;
  brandName: string;
  price: number;
  retailerUrl: string;
  sustainabilityScore: number; // 1-10 scale
  tags: string[]; // e.g., ['organic cotton', 'recycled polyester', 'fair trade']
  category: 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'accessories' | 'shoes';
  colors: string[];
  sizes: string[];
}

export interface Brand {
  brandId: string;
  name: string;
  sustainabilityInfo: {
    materials: string[];
    laborPractices: string;
    environmentalImpact: string;
    certifications: string[];
  };
  certifications: string[];
  website: string;
  logo?: string;
  sustainabilityScore: number; // 1-10 scale
}

export interface Outfit {
  outfitId: string;
  name: string;
  items: Item[];
  occasion: string;
  season: string;
  createdAt: Date;
  userId: string;
  isPublic: boolean;
  likes: number;
}

export interface StylePreference {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
}

// UI Component Props Types
export interface CardProps {
  variant?: 'default' | 'compact';
  className?: string;
  children: React.ReactNode;
}

export interface ItemListProps {
  variant?: 'vertical' | 'horizontal';
  items: Item[];
  onItemClick?: (item: Item) => void;
  onItemLike?: (itemId: string) => void;
  className?: string;
}

export interface BrandBadgeProps {
  variant?: 'small' | 'large';
  brand: Brand;
  showScore?: boolean;
  className?: string;
}

export interface StyleTagProps {
  variant?: 'selectable' | 'static';
  tag: string;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
}

export interface OutfitPreviewProps {
  variant?: 'stacked' | 'gallery';
  outfit: Outfit;
  onOutfitClick?: (outfit: Outfit) => void;
  className?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Store State Types
export interface UserState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  setUser: (user: User) => void;
  updateStylePreferences: (preferences: string[]) => void;
  addLikedItem: (itemId: string) => void;
  removeLikedItem: (itemId: string) => void;
  addDislikedItem: (itemId: string) => void;
  addOwnedItem: (itemId: string) => void;
  removeOwnedItem: (itemId: string) => void;
  clearUser: () => void;
}

export interface ItemsState {
  items: Item[];
  filteredItems: Item[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  hasMore: boolean;
  filters: {
    categories: string[];
    priceRange: [number, number];
    sustainabilityScore: number;
    brands: string[];
    tags: string[];
  };
  setItems: (items: Item[]) => void;
  addItems: (items: Item[]) => void;
  setFilters: (filters: Partial<ItemsState['filters']>) => void;
  clearFilters: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export interface OutfitState {
  outfits: Outfit[];
  currentOutfit: Outfit | null;
  isGenerating: boolean;
  error: string | null;
  setOutfits: (outfits: Outfit[]) => void;
  addOutfit: (outfit: Outfit) => void;
  setCurrentOutfit: (outfit: Outfit | null) => void;
  generateOutfit: (preferences: {
    occasion: string;
    ownedItems: string[];
    stylePreferences: string[];
  }) => Promise<void>;
  setGenerating: (generating: boolean) => void;
  setError: (error: string | null) => void;
}

// Farcaster Frame Types
export interface FrameMetadata {
  title: string;
  image: string;
  buttons: FrameButton[];
  postUrl?: string;
  inputText?: string;
}

export interface FrameButton {
  label: string;
  action: 'post' | 'link' | 'mint';
  target?: string;
}

export interface FrameRequest {
  untrustedData: {
    fid: number;
    url: string;
    messageHash: string;
    timestamp: number;
    network: number;
    buttonIndex: number;
    inputText?: string;
    castId?: {
      fid: number;
      hash: string;
    };
  };
  trustedData: {
    messageBytes: string;
  };
}

// Micro-transaction Types
export interface Transaction {
  id: string;
  userId: string;
  type: 'outfit_generation' | 'styling_session' | 'premium_feature';
  amount: number; // in cents
  currency: 'USD';
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  completedAt?: Date;
  metadata?: Record<string, any>;
}

export interface PaymentMethod {
  id: string;
  type: 'crypto' | 'card';
  details: {
    last4?: string;
    brand?: string;
    walletAddress?: string;
    network?: string;
  };
  isDefault: boolean;
}
