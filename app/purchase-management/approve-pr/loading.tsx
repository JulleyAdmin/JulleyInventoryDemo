import { SkeletonCard, SkeletonTable, SkeletonText, SkeletonList } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ProgressiveLoader } from "@/components/ui/page-loading"

export default function ApprovePRLoading() {
  const loadingSteps = [
    "Loading approval queue...", 
    "Fetching PR details...", 
    "Preparing approval workflows...",
    "Finalizing display..."
  ]

  return (
    <div className="container mx-auto py-6 space-y-6 loading-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <SkeletonText lines={1} variant="shimmer" className="w-64" />
          <SkeletonText lines={1} variant="shimmer" className="w-96" />
        </div>
        <div className="flex gap-2">
          <div className="h-10 w-24 rounded-md bg-muted animate-pulse loading-shimmer"></div>
          <div className="h-10 w-24 rounded-md bg-muted animate-pulse loading-shimmer"></div>
        </div>
      </div>

      {/* Enhanced Approval Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="loading-fade-in">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <SkeletonText lines={1} variant="shimmer" className="w-24" />
                  <div className="h-6 w-12 rounded bg-primary/20 animate-pulse loading-pulse-glow"></div>
                </div>
                <div className="h-8 w-8 rounded-full bg-muted animate-pulse loading-shimmer"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Enhanced Filters */}
      <Card className="loading-fade-in">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="h-10 w-64 rounded-md bg-muted animate-pulse loading-shimmer"></div>
            <div className="h-10 w-48 rounded-md bg-muted animate-pulse loading-shimmer"></div>
            <div className="h-10 w-40 rounded-md bg-muted animate-pulse loading-shimmer"></div>
            <div className="h-10 w-32 rounded-md bg-muted animate-pulse loading-shimmer"></div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Pending Approvals with Progressive Loading */}
      <Card className="loading-fade-in">
        <CardHeader>
          <div className="flex items-center justify-between">
            <SkeletonText lines={1} variant="shimmer" className="w-48" />
            <div className="h-8 w-32 rounded-md bg-muted animate-pulse loading-shimmer"></div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border rounded-lg p-6 space-y-4 loading-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                {/* PR Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <SkeletonText lines={1} variant="shimmer" className="w-20" />
                      <div className="h-5 w-16 rounded-full bg-primary/20 animate-pulse loading-pulse-glow"></div>
                      <div className="h-5 w-14 rounded-full bg-muted animate-pulse loading-shimmer"></div>
                    </div>
                    <SkeletonText lines={1} variant="shimmer" className="w-64" />
                    <div className="flex items-center gap-6">
                      <SkeletonText lines={1} variant="shimmer" className="w-32" />
                      <SkeletonText lines={1} variant="shimmer" className="w-24" />
                      <SkeletonText lines={1} variant="shimmer" className="w-28" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 w-20 rounded-md bg-green-100 animate-pulse loading-shimmer"></div>
                    <div className="h-8 w-24 rounded-md bg-red-100 animate-pulse loading-shimmer"></div>
                    <div className="h-8 w-8 rounded-md bg-muted animate-pulse loading-shimmer"></div>
                  </div>
                </div>
                
                {/* Items Preview with Enhanced Animation */}
                <div className="space-y-3">
                  <SkeletonText lines={1} variant="shimmer" className="w-24" />
                  <div className="border rounded-lg overflow-hidden">
                    <div className="bg-muted/20 p-3">
                      <SkeletonTable rows={0} columns={5} variant="shimmer" />
                    </div>
                    <div className="divide-y">
                      {Array.from({ length: 2 }).map((_, j) => (
                        <div key={j} className="p-3">
                          <SkeletonTable rows={1} columns={5} variant="shimmer" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Enhanced Approval Timeline */}
                <div className="pt-4 border-t">
                  <SkeletonText lines={1} variant="shimmer" className="w-32 mb-3" />
                  <div className="flex items-center gap-4">
                    {Array.from({ length: 4 }).map((_, stepIndex) => (
                      <div key={stepIndex} className="flex items-center gap-2">
                        <div className={`h-6 w-6 rounded-full animate-pulse ${
                          stepIndex === 0 ? 'bg-green-200 loading-pulse-glow' :
                          stepIndex === 1 ? 'bg-primary/20 loading-pulse-glow' :
                          'bg-muted loading-shimmer'
                        }`} />
                        <SkeletonText lines={1} variant="shimmer" className="w-20" />
                        {stepIndex < 3 && <div className="h-px w-8 bg-muted animate-pulse loading-shimmer"></div>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Pagination */}
      <div className="flex items-center justify-between">
        <SkeletonText lines={1} variant="shimmer" className="w-48" />
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-8 w-8 rounded bg-muted animate-pulse loading-shimmer"></div>
          ))}
        </div>
      </div>

      {/* Progressive Loading Indicator */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-card/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border">
          <ProgressiveLoader 
            steps={loadingSteps}
            currentStep={2}
          />
        </div>
      </div>
    </div>
  )
} 