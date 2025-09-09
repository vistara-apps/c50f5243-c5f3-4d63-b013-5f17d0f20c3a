'use client'

import React from 'react'
import Image from 'next/image'
import { Heart, Share2, ShoppingBag } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { OutfitPreviewProps } from '@/types'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function OutfitPreview({ 
  outfit, 
  variant = 'stacked', 
  onItemClick,
  onSave,
  onShare,
  className 
}: OutfitPreviewProps) {
  const totalPrice = outfit.items.reduce((sum, item) => sum + item.price, 0)
  const avgSustainabilityScore = Math.round(
    outfit.items.reduce((sum, item) => sum + item.sustainabilityScore, 0) / outfit.items.length
  )

  const handleSave = () => {
    onSave?.(outfit)
  }

  const handleShare = () => {
    onShare?.(outfit)
  }

  if (variant === 'gallery') {
    return (
      <Card className={cn("overflow-hidden", className)}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{outfit.name}</CardTitle>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" onClick={handleShare}>
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleSave}>
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="capitalize">{outfit.occasion}</span>
            <span>•</span>
            <span className="capitalize">{outfit.season}</span>
            <span>•</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {outfit.items.map((item, index) => (
              <div
                key={item.itemId}
                className="relative aspect-square cursor-pointer group"
                onClick={() => onItemClick?.(item)}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 rounded-lg" />
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="bg-white/90 backdrop-blur-sm rounded px-2 py-1">
                    <p className="text-xs font-medium truncate">{item.name}</p>
                    <p className="text-xs text-gray-600">{formatPrice(item.price)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{outfit.items.length} items</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">Total: {formatPrice(totalPrice)}</p>
                <p className="text-xs text-gray-600">Avg. sustainability: {avgSustainabilityScore}/10</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Stacked variant
  return (
    <Card className={cn("overflow-hidden", className)}>
      <div className="relative">
        {/* Main item image */}
        <div className="relative aspect-[4/5]">
          <Image
            src={outfit.items[0]?.imageUrl || ''}
            alt={outfit.name}
            fill
            className="object-cover"
          />
          
          {/* Stacked items indicator */}
          {outfit.items.length > 1 && (
            <div className="absolute top-4 right-4">
              <div className="flex -space-x-2">
                {outfit.items.slice(1, 4).map((item, index) => (
                  <div
                    key={item.itemId}
                    className="relative w-12 h-12 rounded-full border-2 border-white overflow-hidden"
                    style={{ zIndex: 10 - index }}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
                {outfit.items.length > 4 && (
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                    +{outfit.items.length - 4}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Action buttons */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 bg-white/80 hover:bg-white"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 bg-white/80 hover:bg-white"
              onClick={handleSave}
            >
              <Heart className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <CardContent className="p-4">
          <div className="space-y-2">
            <div>
              <h3 className="font-semibold text-lg">{outfit.name}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="capitalize">{outfit.occasion}</span>
                <span>•</span>
                <span className="capitalize">{outfit.season}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{outfit.items.length} items</span>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatPrice(totalPrice)}</p>
                <p className="text-xs text-gray-600">Sustainability: {avgSustainabilityScore}/10</p>
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  )
}
