'use client'

import { ImgHTMLAttributes } from 'react'

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackClass?: string
}

export default function SafeImage({ src, alt, className, fallbackClass, ...props }: SafeImageProps) {
  if (src && typeof src === 'string' && src.toLowerCase().endsWith('.pdf')) {
    return (
      <div className="w-full h-full bg-blue-50 flex flex-col items-center justify-center p-4 text-center">
        <span className="text-blue-600 font-semibold text-sm mb-1">{alt}</span>
        <span className="text-gray-400 text-xs">Visuel à venir</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      {...props}
      onError={(e) => {
        const target = e.target as HTMLImageElement
        target.style.display = 'none'
        if (fallbackClass && target.parentElement) {
          target.parentElement.classList.add(...fallbackClass.split(' '))
        }
      }}
    />
  )
}
