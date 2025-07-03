import type React from "react"
import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "shimmer" | "pulse" | "wave"
  speed?: "slow" | "normal" | "fast"
}

function Skeleton({ 
  className, 
  variant = "default",
  speed = "normal",
  ...props 
}: SkeletonProps) {
  const speedClasses = {
    slow: "animate-pulse [animation-duration:2s]",
    normal: "animate-pulse",
    fast: "animate-pulse [animation-duration:0.8s]"
  }

  const variantClasses = {
    default: "animate-pulse rounded-md bg-muted",
    shimmer: "animate-pulse rounded-md bg-muted loading-shimmer relative overflow-hidden",
    pulse: "animate-pulse rounded-md bg-muted loading-pulse-glow",
    wave: "rounded-md bg-muted relative overflow-hidden"
  }

  if (variant === "wave") {
    return (
      <div 
        className={cn(variantClasses[variant], className)} 
        {...props}
      >
        <div className="absolute inset-0 flex items-center justify-center space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="w-1 h-4 bg-primary/30 rounded loading-wave-bar"
              style={{ animationDelay: `${-1.4 + i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div 
      className={cn(
        variantClasses[variant],
        speedClasses[speed],
        className
      )} 
      {...props} 
    />
  )
}

// Enhanced skeleton patterns for common layouts
function SkeletonText({ 
  lines = 1, 
  className,
  variant = "default"
}: { 
  lines?: number
  className?: string
  variant?: "default" | "shimmer" | "pulse"
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant={variant}
          className={cn(
            "h-4",
            i === lines - 1 && lines > 1 ? "w-3/4" : "w-full"
          )}
        />
      ))}
    </div>
  )
}

function SkeletonCard({ 
  className,
  showAvatar = false,
  showActions = false,
  variant = "default"
}: {
  className?: string
  showAvatar?: boolean
  showActions?: boolean
  variant?: "default" | "shimmer" | "pulse"
}) {
  return (
    <div className={cn("p-4 space-y-4", className)}>
      <div className="flex items-center space-x-4">
        {showAvatar && (
          <Skeleton variant={variant} className="h-10 w-10 rounded-full" />
        )}
        <div className="space-y-2 flex-1">
          <Skeleton variant={variant} className="h-4 w-3/4" />
          <Skeleton variant={variant} className="h-3 w-1/2" />
        </div>
      </div>
      
      <div className="space-y-2">
        <Skeleton variant={variant} className="h-32 w-full" />
        <Skeleton variant={variant} className="h-4 w-full" />
        <Skeleton variant={variant} className="h-4 w-2/3" />
      </div>

      {showActions && (
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            <Skeleton variant={variant} className="h-8 w-16" />
            <Skeleton variant={variant} className="h-8 w-16" />
          </div>
          <Skeleton variant={variant} className="h-8 w-8" />
        </div>
      )}
    </div>
  )
}

function SkeletonTable({ 
  rows = 5,
  columns = 4,
  className,
  variant = "default"
}: {
  rows?: number
  columns?: number
  className?: string
  variant?: "default" | "shimmer" | "pulse"
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} variant={variant} className="h-4 w-20" />
        ))}
      </div>
      
      {/* Rows */}
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div 
            key={rowIndex} 
            className="grid gap-4" 
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <Skeleton 
                key={colIndex} 
                variant={variant}
                className={cn(
                  "h-4",
                  colIndex === 0 ? "w-16" : colIndex === columns - 1 ? "w-12" : "w-full"
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function SkeletonForm({ 
  fields = 4,
  className,
  variant = "default"
}: {
  fields?: number
  className?: string
  variant?: "default" | "shimmer" | "pulse"
}) {
  return (
    <div className={cn("space-y-6", className)}>
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton variant={variant} className="h-4 w-24" />
          <Skeleton variant={variant} className="h-10 w-full" />
        </div>
      ))}
      
      <div className="flex justify-end space-x-2 pt-4">
        <Skeleton variant={variant} className="h-10 w-20" />
        <Skeleton variant={variant} className="h-10 w-24" />
      </div>
    </div>
  )
}

function SkeletonList({ 
  items = 5,
  showAvatar = true,
  className,
  variant = "default"
}: {
  items?: number
  showAvatar?: boolean
  className?: string
  variant?: "default" | "shimmer" | "pulse"
}) {
  return (
    <div className={cn("space-y-4", className)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center space-x-3 p-3 rounded-lg border">
          {showAvatar && (
            <Skeleton variant={variant} className="h-8 w-8 rounded-full" />
          )}
          <div className="flex-1 space-y-2">
            <Skeleton variant={variant} className="h-4 w-3/4" />
            <Skeleton variant={variant} className="h-3 w-1/2" />
          </div>
          <Skeleton variant={variant} className="h-4 w-16" />
        </div>
      ))}
    </div>
  )
}

export { 
  Skeleton, 
  SkeletonText, 
  SkeletonCard, 
  SkeletonTable, 
  SkeletonForm, 
  SkeletonList 
}
