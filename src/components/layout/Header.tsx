'use client'

import React from 'react'
import { Leaf, User, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUserStore } from '@/store/userStore'

interface HeaderProps {
  onProfileClick?: () => void
  onSettingsClick?: () => void
}

export function Header({ onProfileClick, onSettingsClick }: HeaderProps) {
  const { user } = useUserStore()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-eco-primary" />
            <span className="font-bold text-xl text-eco-primary">EcoStyle</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {user && (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={onSettingsClick}
                className="w-9 h-9"
              >
                <Settings className="w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={onProfileClick}
                className="w-9 h-9"
              >
                {user.profileData?.avatar ? (
                  <img
                    src={user.profileData.avatar}
                    alt="Profile"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
