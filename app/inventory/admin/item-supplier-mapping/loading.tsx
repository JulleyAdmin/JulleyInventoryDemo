import { Skeleton } from "@/components/ui/skeleton"

export default function ItemSupplierMappingLoading() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-4 w-96 mt-2" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      <div className="border rounded-lg p-6 space-y-6">
        <div>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <Skeleton className="h-10 w-72" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-24" />
            <Skeleton className="h-9 w-24" />
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center h-12 px-4 border-b bg-muted/50">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-32 ml-8" />
            <Skeleton className="h-4 w-16 ml-8" />
            <Skeleton className="h-4 w-32 ml-8" />
            <Skeleton className="h-4 w-16 ml-8" />
            <Skeleton className="h-4 w-16 ml-8" />
            <Skeleton className="h-4 w-16 ml-8" />
            <Skeleton className="h-4 w-16 ml-8" />
            <Skeleton className="h-4 w-16 ml-auto" />
          </div>

          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center h-16 px-4 border-b">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-32 ml-8" />
              <Skeleton className="h-4 w-16 ml-8" />
              <Skeleton className="h-4 w-32 ml-8" />
              <Skeleton className="h-4 w-16 ml-8" />
              <Skeleton className="h-4 w-16 ml-8" />
              <Skeleton className="h-4 w-16 ml-8" />
              <Skeleton className="h-4 w-16 ml-8" />
              <div className="ml-auto flex gap-2">
                <Skeleton className="h-8 w-8" />
                <Skeleton className="h-8 w-8" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
