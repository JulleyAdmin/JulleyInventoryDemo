import { Skeleton } from "@/components/ui/skeleton"

export default function CreateStockIssueLoading() {
  return (
    <div className="container mx-auto py-6 space-y-8">
      <div className="flex flex-col space-y-2">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-5 w-1/2" />
      </div>

      <div className="border rounded-md">
        <div className="px-4 py-3 bg-muted/40 border-b">
          <Skeleton className="h-6 w-40" />
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-32" />
            <Skeleton className="h-32" />
          </div>
        </div>
      </div>

      <div className="border rounded-md">
        <div className="px-4 py-3 bg-muted/40 border-b">
          <Skeleton className="h-6 w-20" />
        </div>
        <div className="p-4">
          <Skeleton className="h-64 w-full" />
        </div>
      </div>

      <div className="border rounded-md">
        <div className="px-4 py-3 bg-muted/40 border-b">
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
          <Skeleton className="h-32 w-full mt-6" />
        </div>
      </div>

      <div className="h-16" />
    </div>
  )
}
