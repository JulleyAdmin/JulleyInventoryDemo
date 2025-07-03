import { cn } from "@/lib/utils"

interface PageLoadingProps {
  className?: string
  message?: string
  showProgress?: boolean
  variant?: "default" | "minimal" | "detailed"
  duration?: number
}

export function PageLoading({ 
  className, 
  message = "Loading...", 
  showProgress = false,
  variant = "default",
  duration = 3000
}: PageLoadingProps) {
  if (variant === "minimal") {
    return (
      <div className={cn(
        "flex items-center justify-center py-8",
        className
      )}>
        <div className="flex items-center space-x-3">
          <LoadingSpinner size="md" />
          <span className="text-sm text-muted-foreground">{message}</span>
        </div>
      </div>
    )
  }

  if (variant === "detailed") {
    return (
      <div className={cn(
        "flex h-[70vh] w-full flex-col items-center justify-center space-y-6",
        className
      )}>
        {/* Pulsing Logo/Brand Area */}
        <div className="relative">
          <div className="h-16 w-16 rounded-full bg-primary/10 animate-pulse"></div>
          <div className="absolute inset-0 h-16 w-16 rounded-full border-4 border-primary/20 animate-spin"></div>
          <div className="absolute inset-2 h-12 w-12 rounded-full bg-primary animate-pulse"></div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-64 space-y-3">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{message}</span>
            <span className="animate-pulse">Please wait...</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full animate-pulse"
              style={{
                animation: `loading-progress ${duration}ms ease-in-out infinite`
              }}
            ></div>
          </div>
        </div>

        {/* Loading Steps */}
        <div className="space-y-2 text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
          </div>
          <p className="text-xs text-muted-foreground animate-pulse">
            Preparing your workspace
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "flex h-[60vh] w-full flex-col items-center justify-center space-y-6",
      className
    )}>
      {/* Enhanced Main Spinner */}
      <div className="relative">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary/20 border-t-primary"></div>
        <div className="absolute inset-0 h-12 w-12 animate-pulse rounded-full border-4 border-primary/10"></div>
        <div className="absolute inset-1 h-10 w-10 animate-spin rounded-full border-2 border-primary/30 border-b-transparent [animation-delay:-0.15s]"></div>
      </div>
      
      {/* Loading Message with Animation */}
      <div className="text-center space-y-3">
        <p className="text-sm font-medium text-muted-foreground animate-pulse">
          {message}
        </p>
        {showProgress && (
          <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse"></div>
          </div>
        )}
        
        {/* Breathing Animation */}
        <div className="flex justify-center space-x-1">
          <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="h-2 w-2 bg-primary rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  )
}

// Enhanced Loading Spinner with more options
export function LoadingSpinner({ 
  className, 
  size = "md",
  variant = "default"
}: { 
  className?: string
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  variant?: "default" | "dots" | "pulse" | "bars"
}) {
  const sizeClasses = {
    xs: "h-3 w-3",
    sm: "h-4 w-4",
    md: "h-6 w-6", 
    lg: "h-8 w-8",
    xl: "h-10 w-10"
  }

  if (variant === "dots") {
    const dotSizes = {
      xs: "h-1 w-1",
      sm: "h-1.5 w-1.5",
      md: "h-2 w-2",
      lg: "h-2.5 w-2.5",
      xl: "h-3 w-3"
    }
    
    return (
      <div className={cn("flex items-center space-x-1", className)}>
        <div className={cn("bg-primary rounded-full animate-bounce [animation-delay:-0.3s]", dotSizes[size])}></div>
        <div className={cn("bg-primary rounded-full animate-bounce [animation-delay:-0.15s]", dotSizes[size])}></div>
        <div className={cn("bg-primary rounded-full animate-bounce", dotSizes[size])}></div>
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <div className={cn(
        "rounded-full bg-primary animate-pulse",
        sizeClasses[size],
        className
      )} />
    )
  }

  if (variant === "bars") {
    const barSizes = {
      xs: "h-2 w-0.5",
      sm: "h-3 w-0.5",
      md: "h-4 w-1",
      lg: "h-5 w-1",
      xl: "h-6 w-1"
    }
    
    return (
      <div className={cn("flex items-end space-x-0.5", className)}>
        <div className={cn("bg-primary animate-pulse [animation-delay:-0.4s]", barSizes[size])}></div>
        <div className={cn("bg-primary animate-pulse [animation-delay:-0.2s]", barSizes[size])}></div>
        <div className={cn("bg-primary animate-pulse", barSizes[size])}></div>
        <div className={cn("bg-primary animate-pulse [animation-delay:-0.3s]", barSizes[size])}></div>
        <div className={cn("bg-primary animate-pulse [animation-delay:-0.1s]", barSizes[size])}></div>
      </div>
    )
  }
  
  return (
    <div className={cn(
      "animate-spin rounded-full border-2 border-primary/20 border-t-primary",
      sizeClasses[size],
      className
    )} />
  )
}

// Enhanced Loading Overlay with better visual feedback
export function LoadingOverlay({ 
  className,
  message = "Loading...",
  transparent = false,
  showCancel = false,
  onCancel,
  variant = "default"
}: {
  className?: string
  message?: string
  transparent?: boolean
  showCancel?: boolean
  onCancel?: () => void
  variant?: "default" | "blur" | "dark"
}) {
  const getBackgroundClass = () => {
    if (variant === "blur") {
      return "bg-background/60 backdrop-blur-md"
    }
    if (variant === "dark") {
      return "bg-black/50 backdrop-blur-sm"
    }
    return transparent ? "bg-background/50" : "bg-background/80"
  }

  return (
    <div className={cn(
      "absolute inset-0 flex items-center justify-center z-50",
      getBackgroundClass(),
      className
    )}>
      <div className="flex flex-col items-center space-y-4 p-6 rounded-lg bg-card shadow-lg border">
        <LoadingSpinner size="lg" />
        <div className="text-center space-y-2">
          <p className="text-sm font-medium text-foreground">
            {message}
          </p>
          {showCancel && (
            <button
              onClick={onCancel}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// New: Skeleton Loading for specific components
export function SkeletonLoader({ 
  className,
  variant = "default"
}: {
  className?: string
  variant?: "default" | "card" | "table" | "form"
}) {
  if (variant === "card") {
    return (
      <div className={cn("space-y-4", className)}>
        <div className="h-4 bg-muted rounded animate-pulse"></div>
        <div className="h-32 bg-muted rounded animate-pulse"></div>
        <div className="flex justify-between">
          <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
          <div className="h-4 w-16 bg-muted rounded animate-pulse"></div>
        </div>
      </div>
    )
  }

  if (variant === "table") {
    return (
      <div className={cn("space-y-2", className)}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex space-x-4">
            <div className="h-4 w-8 bg-muted rounded animate-pulse"></div>
            <div className="h-4 flex-1 bg-muted rounded animate-pulse"></div>
            <div className="h-4 w-20 bg-muted rounded animate-pulse"></div>
            <div className="h-4 w-16 bg-muted rounded animate-pulse"></div>
          </div>
        ))}
      </div>
    )
  }

  if (variant === "form") {
    return (
      <div className={cn("space-y-6", className)}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
            <div className="h-10 w-full bg-muted rounded animate-pulse"></div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className={cn("h-4 bg-muted rounded animate-pulse", className)} />
  )
}

// New: Progressive Loading Component
export function ProgressiveLoader({ 
  steps,
  currentStep = 0,
  className
}: {
  steps: string[]
  currentStep?: number
  className?: string
}) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
      
      <div className="space-y-2">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className={cn(
              "h-2 w-2 rounded-full",
              index < currentStep ? "bg-green-500" : 
              index === currentStep ? "bg-primary animate-pulse" : 
              "bg-muted"
            )} />
            <span className={cn(
              "text-sm",
              index <= currentStep ? "text-foreground" : "text-muted-foreground"
            )}>
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
} 