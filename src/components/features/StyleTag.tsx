'use client'

import React from 'react'
import { StyleTagProps } from '@/types'
import { cn } from '@/lib/utils'

export function StyleTag({ 
  tag, 
  variant = 'static', 
  isSelected = false,
  onClick,
  className 
}: StyleTagProps) {
  const baseClasses = "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium transition-colors"
  
  const variantClasses = {
    static: "bg-gray-100 text-gray-700",
    selectable: cn(
      "cursor-pointer border",
      isSelected 
        ? "bg-eco-primary text-white border-eco-primary" 
        : "bg-white text-gray-700 border-gray-200 hover:border-eco-primary hover:text-eco-primary"
    )
  }

  return (
    <span 
      className={cn(baseClasses, variantClasses[variant], className)}
      onClick={variant === 'selectable' ? onClick : undefined}
    >
      {tag}
    </span>
  )
}
