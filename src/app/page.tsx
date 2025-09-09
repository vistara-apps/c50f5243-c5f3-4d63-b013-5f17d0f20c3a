'use client'

import React, { useState, useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { ItemList } from '@/components/features/ItemList'
import { OutfitPreview } from '@/components/features/OutfitPreview'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StyleTag } from '@/components/features/StyleTag'
import { useUserStore } from '@/store/userStore'
import { useItemsStore } from '@/store/itemsStore'
import { useOutfitStore } from '@/store/outfitStore'
import { mockItems, mockUser, mockOutfits, getPersonalizedItems } from '@/data/mockData'
import { STYLE_PREFERENCES, OCCASIONS } from '@/lib/constants'
import { Item, Outfit } from '@/types'
import { Sparkles, Loader2 } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('feed')
  const [selectedOccasion, setSelectedOccasion] = useState('')
  
  const { user, setUser } = useUserStore()
  const { items, setItems } = useItemsStore()
  const { outfits, currentOutfit, isGenerating, generateOutfit } = useOutfitStore()

  // Initialize data on mount
  useEffect(() => {
    if (!user) {
      setUser(mockUser)
    }
    if (items.length === 0) {
      setItems(mockItems)
    }
  }, [user, items, setUser, setItems])

  const handleItemClick = (item: Item) => {
    // Handle item detail view - could open modal or navigate
    console.log('Item clicked:', item)
  }

  const handleGenerateOutfit = async () => {
    if (!user || !selectedOccasion) return
    
    await generateOutfit({
      occasion: selectedOccasion,
      ownedItems: user.ownedItems,
      stylePreferences: user.stylePreferences,
    })
  }

  const handleOutfitSave = (outfit: Outfit) => {
    console.log('Save outfit:', outfit)
  }

  const handleOutfitShare = (outfit: Outfit) => {
    console.log('Share outfit:', outfit)
  }

  const renderFeedTab = () => {
    const personalizedItems = user ? getPersonalizedItems(user, mockItems) : mockItems
    
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Style Feed</h1>
          <p className="text-gray-600">Discover sustainable fashion that matches your style</p>
        </div>
        
        {user && (
          <div className="px-4">
            <h2 className="text-lg font-semibold mb-3">Your Style Preferences</h2>
            <div className="flex flex-wrap gap-2">
              {user.stylePreferences.map((pref) => {
                const styleInfo = STYLE_PREFERENCES.find(s => s.id === pref)
                return (
                  <StyleTag 
                    key={pref} 
                    tag={styleInfo?.name || pref} 
                    variant="static"
                  />
                )
              })}
            </div>
          </div>
        )}
        
        <div className="px-4">
          <ItemList 
            items={personalizedItems}
            onItemClick={handleItemClick}
          />
        </div>
      </div>
    )
  }

  const renderOutfitsTab = () => {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Outfits</h1>
          <p className="text-gray-600">Saved outfit combinations</p>
        </div>
        
        <div className="px-4">
          {outfits.length === 0 ? (
            <div className="text-center py-12">
              <Sparkles className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No outfits yet</h3>
              <p className="text-gray-500 mb-4">Generate your first outfit to get started</p>
              <Button onClick={() => setActiveTab('generate')}>
                Generate Outfit
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {outfits.map((outfit) => (
                <OutfitPreview
                  key={outfit.outfitId}
                  outfit={outfit}
                  variant="stacked"
                  onItemClick={handleItemClick}
                  onSave={handleOutfitSave}
                  onShare={handleOutfitShare}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderGenerateTab = () => {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Generate Outfit</h1>
          <p className="text-gray-600">AI-powered styling suggestions</p>
        </div>
        
        <div className="px-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Choose an Occasion</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {OCCASIONS.map((occasion) => (
                  <Button
                    key={occasion}
                    variant={selectedOccasion === occasion ? "default" : "outline"}
                    onClick={() => setSelectedOccasion(occasion)}
                    className="capitalize"
                  >
                    {occasion}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Button 
            onClick={handleGenerateOutfit}
            disabled={!selectedOccasion || isGenerating}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Outfit
              </>
            )}
          </Button>
          
          {currentOutfit && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Generated Outfit</h3>
              <OutfitPreview
                outfit={currentOutfit}
                variant="gallery"
                onItemClick={handleItemClick}
                onSave={handleOutfitSave}
                onShare={handleOutfitShare}
              />
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderLikedTab = () => {
    const likedItems = user ? mockItems.filter(item => user.likedItems.includes(item.itemId)) : []
    
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Liked Items</h1>
          <p className="text-gray-600">Items you've saved for later</p>
        </div>
        
        <div className="px-4">
          <ItemList 
            items={likedItems}
            onItemClick={handleItemClick}
          />
        </div>
      </div>
    )
  }

  const renderProfileTab = () => {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Your sustainable fashion journey</p>
        </div>
        
        <div className="px-4 space-y-6">
          {user && (
            <>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    {user.profileData?.avatar && (
                      <img
                        src={user.profileData.avatar}
                        alt="Profile"
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <h3 className="text-lg font-semibold">{user.profileData?.displayName}</h3>
                      <p className="text-gray-600">{user.profileData?.bio}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Your Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-eco-primary">{user.likedItems.length}</div>
                      <div className="text-sm text-gray-600">Liked Items</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-eco-primary">{user.ownedItems.length}</div>
                      <div className="text-sm text-gray-600">Owned Items</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-eco-primary">{outfits.length}</div>
                      <div className="text-sm text-gray-600">Outfits</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    )
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'feed':
        return renderFeedTab()
      case 'outfits':
        return renderOutfitsTab()
      case 'generate':
        return renderGenerateTab()
      case 'liked':
        return renderLikedTab()
      case 'profile':
        return renderProfileTab()
      default:
        return renderFeedTab()
    }
  }

  return (
    <div className="min-h-screen bg-eco-bg">
      <Header />
      
      <main className="pb-20">
        {renderActiveTab()}
      </main>
      
      <Navigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
    </div>
  )
}
