import { Skeleton } from "@/components/ui/skeleton"

export default function ConfirmationLoading() {
  return (
    <div className="container mx-auto py-12">
      <div className="max-w-md mx-auto text-center">
        <Skeleton className="h-16 w-16 rounded-full mx-auto mb-4" />
        <Skeleton className="h-8 w-64 mx-auto mb-2" />
        <Skeleton className="h-4 w-80 mx-auto mb-6" />
        <Skeleton className="h-20 w-full mb-6" />
        <Skeleton className="h-10 w-full mb-3" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}
