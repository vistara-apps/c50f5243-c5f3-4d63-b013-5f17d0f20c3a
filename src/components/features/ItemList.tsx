'use client'

import React from 'react'
import { ItemCard } from './ItemCard'
import { ItemListProps } from '@/types'
import { cn } from '@/lib/utils'

export function ItemList({ 
  items, 
  variant = 'vertical', 
  onItemClick,
  onItemLike,
  className 
}: ItemListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-2">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No items found</h3>
        <p className="text-gray-500">Try adjusting your filters or search terms.</p>
      </div>
    )
  }

  const gridClasses = {
    vertical: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
    horizontal: "flex gap-4 overflow-x-auto pb-4"
  }

  const itemClasses = {
    vertical: "",
    horizontal: "flex-shrink-0 w-64"
  }

  return (
    <div className={cn(gridClasses[variant], className)}>
      {items.map((item) => (
        <ItemCard
          key={item.itemId}
          item={item}
          variant={variant === 'horizontal' ? 'default' : 'default'}
          onItemClick={onItemClick}
          className={itemClasses[variant]}
        />
      ))}
    </div>
  )
}
