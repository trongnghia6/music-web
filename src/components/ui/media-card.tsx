'use client'

import { cn } from '@/lib/utils'
import Image from 'next/image'
import { PlayIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface MediaCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  imageUrl: string
  aspectRatio?: 'portrait' | 'square'
  width?: number
  onPlay?: () => void
}

export function MediaCard({
  title,
  description,
  imageUrl,
  aspectRatio = 'square',
  width,
  className,
  onPlay,
  ...props
}: MediaCardProps) {
  return (
    <div className={cn('group relative space-y-3', className)} {...props}>
      <div className="relative overflow-hidden rounded-md">
        <div className={cn(
          'relative',
          aspectRatio === 'portrait' ? 'aspect-[3/4]' : 'aspect-square',
          width ? `w-[${width}px]` : 'w-full'
        )}>
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-all group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            onClick={onPlay}
            size="icon"
            variant="secondary"
            className="h-12 w-12 rounded-full"
          >
            <PlayIcon className="h-6 w-6" />
          </Button>
        </div>
      </div>
      <div className="space-y-1">
        <h3 className="font-medium leading-none truncate">{title}</h3>
        {description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
        )}
      </div>
    </div>
  )
}
