'use client'

import React from 'react'
import { Leaf, ExternalLink } from 'lucide-react'
import { BrandBadgeProps } from '@/types'
import { formatSustainabilityScore, getSustainabilityScoreColor } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function BrandBadge({ 
  brand, 
  variant = 'small', 
  showScore = true,
  className 
}: BrandBadgeProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    window.open(brand.website, '_blank', 'noopener,noreferrer')
  }

  if (variant === 'small') {
    return (
      <div 
        className={cn(
          "inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full cursor-pointer hover:bg-gray-200 transition-colors",
          className
        )}
        onClick={handleClick}
      >
        <span className="text-xs font-medium truncate max-w-20">{brand.name}</span>
        {showScore && (
          <div className="flex items-center gap-0.5">
            <Leaf className={cn("w-3 h-3", getSustainabilityScoreColor(brand.sustainabilityScore))} />
            <span className={cn("text-xs", getSustainabilityScoreColor(brand.sustainabilityScore))}>
              {brand.sustainabilityScore}
            </span>
          </div>
        )}
        <ExternalLink className="w-3 h-3 text-gray-500" />
      </div>
    )
  }

  return (
    <div 
      className={cn(
        "p-4 bg-white rounded-lg border border-gray-200 cursor-pointer hover:shadow-md transition-shadow",
        className
      )}
      onClick={handleClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-lg">{brand.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Leaf className={cn("w-4 h-4", getSustainabilityScoreColor(brand.sustainabilityScore))} />
              <span className={cn("text-sm font-medium", getSustainabilityScoreColor(brand.sustainabilityScore))}>
                {formatSustainabilityScore(brand.sustainabilityScore)} ({brand.sustainabilityScore}/10)
              </span>
            </div>
            <ExternalLink className="w-4 h-4 text-gray-500" />
          </div>
        </div>
        {brand.logo && (
          <img 
            src={brand.logo} 
            alt={`${brand.name} logo`}
            className="w-12 h-6 object-contain"
          />
        )}
      </div>
      
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-1">Materials</h4>
          <div className="flex flex-wrap gap-1">
            {brand.sustainabilityInfo.materials.map((material) => (
              <span 
                key={material}
                className="px-2 py-1 bg-eco-primary/10 text-eco-primary text-xs rounded-full"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-1">Certifications</h4>
          <div className="flex flex-wrap gap-1">
            {brand.certifications.map((cert) => (
              <span 
                key={cert}
                className="px-2 py-1 bg-eco-accent/10 text-eco-accent text-xs rounded-full"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-1">Labor Practices</h4>
          <p className="text-xs text-gray-600 line-clamp-2">
            {brand.sustainabilityInfo.laborPractices}
          </p>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-1">Environmental Impact</h4>
          <p className="text-xs text-gray-600 line-clamp-2">
            {brand.sustainabilityInfo.environmentalImpact}
          </p>
        </div>
      </div>
    </div>
  )
}
