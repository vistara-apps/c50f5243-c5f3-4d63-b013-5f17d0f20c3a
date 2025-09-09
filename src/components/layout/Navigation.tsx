'use client'

import React from 'react'
import { Home, Heart, Shirt, User, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface NavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const navigationItems = [
  { id: 'feed', label: 'Feed', icon: Home },
  { id: 'outfits', label: 'Outfits', icon: Shirt },
  { id: 'generate', label: 'Generate', icon: Sparkles },
  { id: 'liked', label: 'Liked', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
]

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-4 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 h-auto py-2 px-3 min-w-0",
                isActive 
                  ? "text-eco-primary" 
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <Icon className={cn(
                "w-5 h-5",
                isActive && "text-eco-primary"
              )} />
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          )
        })}
      </div>
    </nav>
  )
}
