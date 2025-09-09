import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { OutfitState, Outfit } from '@/types'
import { STORAGE_KEYS, ERROR_MESSAGES } from '@/lib/constants'
import { generateOutfitSuggestions } from '@/data/mockData'

export const useOutfitStore = create<OutfitState>()(
  persist(
    (set, get) => ({
      outfits: [],
      currentOutfit: null,
      isGenerating: false,
      error: null,

      setOutfits: (outfits: Outfit[]) => {
        set({ outfits, error: null })
      },

      addOutfit: (outfit: Outfit) => {
        const { outfits } = get()
        set({ 
          outfits: [outfit, ...outfits],
          currentOutfit: outfit,
          error: null 
        })
      },

      setCurrentOutfit: (outfit: Outfit | null) => {
        set({ currentOutfit: outfit })
      },

      generateOutfit: async (preferences: {
        occasion: string
        ownedItems: string[]
        stylePreferences: string[]
      }) => {
        set({ isGenerating: true, error: null })
        
        try {
          // Simulate API call delay
          await new Promise(resolve => setTimeout(resolve, 2000))
          
          // Generate outfit using mock data function
          const suggestedItems = generateOutfitSuggestions(
            preferences.occasion,
            preferences.ownedItems,
            preferences.stylePreferences
          )
          
          if (suggestedItems.length === 0) {
            throw new Error('No suitable items found for this occasion and style preferences')
          }
          
          // Create new outfit
          const newOutfit: Outfit = {
            outfitId: `outfit-${Date.now()}`,
            name: `${preferences.occasion.charAt(0).toUpperCase() + preferences.occasion.slice(1)} Outfit`,
            items: suggestedItems,
            occasion: preferences.occasion,
            season: 'all-season', // Could be determined by current date
            createdAt: new Date(),
            userId: 'current-user', // Would come from user store
            isPublic: false,
            likes: 0,
          }
          
          const { outfits } = get()
          set({ 
            outfits: [newOutfit, ...outfits],
            currentOutfit: newOutfit,
            isGenerating: false,
            error: null 
          })
          
        } catch (error) {
          set({ 
            isGenerating: false, 
            error: error instanceof Error ? error.message : ERROR_MESSAGES.outfitGenerationFailed 
          })
        }
      },

      setGenerating: (generating: boolean) => {
        set({ isGenerating: generating })
      },

      setError: (error: string | null) => {
        set({ error, isGenerating: false })
      },
    }),
    {
      name: STORAGE_KEYS.outfits,
      partialize: (state) => ({ 
        outfits: state.outfits,
        currentOutfit: state.currentOutfit 
      }),
    }
  )
)
