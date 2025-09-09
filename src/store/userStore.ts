import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { UserState, User } from '@/types'
import { STORAGE_KEYS } from '@/lib/constants'

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      error: null,

      setUser: (user: User) => {
        set({ user, error: null })
      },

      updateStylePreferences: (preferences: string[]) => {
        const { user } = get()
        if (user) {
          set({
            user: {
              ...user,
              stylePreferences: preferences,
            },
          })
        }
      },

      addLikedItem: (itemId: string) => {
        const { user } = get()
        if (user && !user.likedItems.includes(itemId)) {
          set({
            user: {
              ...user,
              likedItems: [...user.likedItems, itemId],
              dislikedItems: user.dislikedItems.filter(id => id !== itemId),
            },
          })
        }
      },

      removeLikedItem: (itemId: string) => {
        const { user } = get()
        if (user) {
          set({
            user: {
              ...user,
              likedItems: user.likedItems.filter(id => id !== itemId),
            },
          })
        }
      },

      addDislikedItem: (itemId: string) => {
        const { user } = get()
        if (user && !user.dislikedItems.includes(itemId)) {
          set({
            user: {
              ...user,
              dislikedItems: [...user.dislikedItems, itemId],
              likedItems: user.likedItems.filter(id => id !== itemId),
            },
          })
        }
      },

      addOwnedItem: (itemId: string) => {
        const { user } = get()
        if (user && !user.ownedItems.includes(itemId)) {
          set({
            user: {
              ...user,
              ownedItems: [...user.ownedItems, itemId],
            },
          })
        }
      },

      removeOwnedItem: (itemId: string) => {
        const { user } = get()
        if (user) {
          set({
            user: {
              ...user,
              ownedItems: user.ownedItems.filter(id => id !== itemId),
            },
          })
        }
      },

      clearUser: () => {
        set({ user: null, error: null })
      },
    }),
    {
      name: STORAGE_KEYS.user,
      partialize: (state) => ({ user: state.user }),
    }
  )
)
