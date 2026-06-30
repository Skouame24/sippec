'use client'

import { ImgHTMLAttributes } from 'react'

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackClass?: string
}

export default function SafeImage({ src, alt, className, fallbackClass, ...props }: SafeImageProps) {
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
