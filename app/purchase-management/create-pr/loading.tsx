import { SkeletonCard, SkeletonForm, SkeletonTable, SkeletonText } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { PageLoading } from "@/components/ui/page-loading"

export default function CreatePRLoading() {
  return (
    <div className="container mx-auto py-6 space-y-6 loading-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <SkeletonText lines={1} variant="shimmer" className="w-64" />
          <SkeletonText lines={1} variant="shimmer" className="w-96" />
        </div>
        <div className="h-10 w-24 rounded-md bg-muted animate-pulse loading-shimmer"></div>
      </div>

      {/* Main Form Card */}
      <Card className="loading-fade-in">
        <CardHeader>
          <SkeletonText lines={1} variant="shimmer" className="w-48" />
          <SkeletonText lines={1} variant="shimmer" className="w-80" />
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Information Form */}
          <SkeletonForm fields={4} variant="shimmer" />

          {/* Items Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <SkeletonText lines={1} variant="shimmer" className="w-32" />
              <div className="h-9 w-24 rounded-md bg-muted animate-pulse loading-shimmer"></div>
            </div>
            
            {/* Enhanced Items Table */}
            <div className="border rounded-lg overflow-hidden">
              <div className="p-4 border-b bg-muted/40">
                <SkeletonTable rows={0} columns={6} variant="shimmer" />
              </div>
              <div className="divide-y">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="p-4">
                    <SkeletonTable rows={1} columns={6} variant="shimmer" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Business Justification */}
          <div className="space-y-2">
            <SkeletonText lines={1} variant="shimmer" className="w-40" />
            <div className="h-24 w-full rounded-md bg-muted animate-pulse loading-shimmer"></div>
          </div>
        </CardContent>
      </Card>

      {/* Cost Summary Card */}
      <Card className="loading-fade-in">
        <CardContent className="p-6">
          <div className="space-y-4">
            <SkeletonText lines={1} variant="shimmer" className="w-32" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <SkeletonText lines={1} variant="shimmer" className="w-24" />
                  <SkeletonText lines={1} variant="shimmer" className="w-20" />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4">
        <div className="h-10 w-24 rounded-md bg-muted animate-pulse loading-shimmer"></div>
        <div className="h-10 w-32 rounded-md bg-muted animate-pulse loading-shimmer"></div>
        <div className="h-10 w-36 rounded-md bg-primary/20 animate-pulse loading-pulse-glow"></div>
      </div>

      {/* Add floating loading indicator */}
      <div className="fixed bottom-6 right-6 z-50">
        <PageLoading 
          variant="minimal" 
          message="Preparing form..."
          className="bg-card/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border"
        />
      </div>
    </div>
  )
} 