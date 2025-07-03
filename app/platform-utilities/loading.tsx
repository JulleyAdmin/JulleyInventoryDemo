import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-10 w-[250px]" />
        <Skeleton className="h-4 w-[450px]" />
      </div>

      <Skeleton className="h-10 w-[300px] mt-4" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
        {Array(6)
          .fill(0)
          .map((_, i) => (
            <Skeleton key={i} className="h-[140px] w-full" />
          ))}
      </div>
    </div>
  )
}
