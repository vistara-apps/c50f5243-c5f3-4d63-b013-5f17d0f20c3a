'use client'

import React from 'react'
import Image from 'next/image'
import { Heart, ExternalLink, Leaf } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BrandBadge } from './BrandBadge'
import { StyleTag } from './StyleTag'
import { Item } from '@/types'
import { formatPrice, getSustainabilityScoreColor, formatSustainabilityScore } from '@/lib/utils'
import { useUserStore } from '@/store/userStore'
import { mockBrands } from '@/data/mockData'
import { cn } from '@/lib/utils'

interface ItemCardProps {
  item: Item
  variant?: 'default' | 'compact'
  onItemClick?: (item: Item) => void
  className?: string
}

export function ItemCard({ 
  item, 
  variant = 'default', 
  onItemClick,
  className 
}: ItemCardProps) {
  const { user, addLikedItem, removeLikedItem, addDislikedItem } = useUserStore()
  
  const isLiked = user?.likedItems.includes(item.itemId) || false
  const isOwned = user?.ownedItems.includes(item.itemId) || false
  const brand = mockBrands.find(b => b.name === item.brandName)

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isLiked) {
      removeLikedItem(item.itemId)
    } else {
      addLikedItem(item.itemId)
    }
  }

  const handleDislike = (e: React.MouseEvent) => {
    e.stopPropagation()
    addDislikedItem(item.itemId)
  }

  const handleClick = () => {
    onItemClick?.(item)
  }

  const handleExternalLink = (e: React.MouseEvent) => {
    e.stopPropagation()
    window.open(item.retailerUrl, '_blank', 'noopener,noreferrer')
  }

  if (variant === 'compact') {
    return (
      <Card 
        variant="compact" 
        className={cn(
          "cursor-pointer hover:shadow-md transition-shadow duration-200",
          className
        )}
        onClick={handleClick}
      >
        <div className="flex gap-3">
          <div className="relative w-16 h-16 flex-shrink-0">
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              className="object-cover rounded-md"
            />
            {isOwned && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-eco-primary rounded-full flex items-center justify-center">
                <span className="text-xs text-white">✓</span>
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm truncate">{item.name}</h3>
            <p className="text-xs text-eco-text-secondary truncate">{item.brandName}</p>
            <div className="flex items-center justify-between mt-1">
              <span className="font-semibold text-sm">{formatPrice(item.price)}</span>
              <div className="flex items-center gap-1">
                <Leaf className={cn("w-3 h-3", getSustainabilityScoreColor(item.sustainabilityScore))} />
                <span className={cn("text-xs", getSustainabilityScoreColor(item.sustainabilityScore))}>
                  {item.sustainabilityScore}
                </span>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 flex-shrink-0"
            onClick={handleLike}
          >
            <Heart 
              className={cn(
                "w-4 h-4",
                isLiked ? "fill-red-500 text-red-500" : "text-gray-400"
              )} 
            />
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card 
      className={cn(
        "cursor-pointer hover:shadow-lg transition-all duration-200 overflow-hidden",
        className
      )}
      onClick={handleClick}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-200 hover:scale-105"
        />
        
        {/* Owned indicator */}
        {isOwned && (
          <div className="absolute top-2 left-2 bg-eco-primary text-white px-2 py-1 rounded-full text-xs font-medium">
            Owned
          </div>
        )}
        
        {/* Action buttons */}
        <div className="absolute top-2 right-2 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 bg-white/80 hover:bg-white"
            onClick={handleExternalLink}
          >
            <ExternalLink className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 bg-white/80 hover:bg-white"
            onClick={handleLike}
          >
            <Heart 
              className={cn(
                "w-4 h-4",
                isLiked ? "fill-red-500 text-red-500" : "text-gray-600"
              )} 
            />
          </Button>
        </div>
        
        {/* Sustainability score */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
          <Leaf className={cn("w-3 h-3", getSustainabilityScoreColor(item.sustainabilityScore))} />
          <span className={cn("text-xs font-medium", getSustainabilityScoreColor(item.sustainabilityScore))}>
            {formatSustainabilityScore(item.sustainabilityScore)}
          </span>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-2">
          <div>
            <h3 className="font-semibold text-base line-clamp-2">{item.name}</h3>
            <p className="text-sm text-eco-text-secondary">{item.brandName}</p>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-bold text-lg">{formatPrice(item.price)}</span>
            {brand && <BrandBadge brand={brand} variant="small" />}
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((tag) => (
              <StyleTag 
                key={tag} 
                tag={tag} 
                variant="static"
                className="text-xs"
              />
            ))}
            {item.tags.length > 3 && (
              <span className="text-xs text-eco-text-secondary">
                +{item.tags.length - 3} more
              </span>
            )}
          </div>
          
          {/* Colors */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-eco-text-secondary">Colors:</span>
            <div className="flex gap-1">
              {item.colors.slice(0, 4).map((color) => (
                <div
                  key={color}
                  className="w-4 h-4 rounded-full border border-gray-200"
                  style={{ backgroundColor: color === 'white' ? '#f8f9fa' : color }}
                  title={color}
                />
              ))}
              {item.colors.length > 4 && (
                <span className="text-xs text-eco-text-secondary ml-1">
                  +{item.colors.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
