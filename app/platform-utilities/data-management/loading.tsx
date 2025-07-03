import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <Skeleton className="h-8 w-[300px]" />

      <div className="flex flex-col gap-2">
        <Skeleton className="h-10 w-[250px]" />
        <Skeleton className="h-4 w-[450px]" />
      </div>

      <Skeleton className="h-10 w-[300px] mt-4" />

      <div className="space-y-4 mt-4">
        <Skeleton className="h-[400px] w-full" />
      </div>
    </div>
  )
}
