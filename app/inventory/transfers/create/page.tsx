import { RouteGuard } from "@/lib/features/route-guard"

export default function CreateTransferPage() {
  // ... existing state and functions ...

  return (
    <RouteGuard
      feature="stockTransfers"
      fallbackMessage="Stock Transfers feature is not available with your current subscription. Please enable it in Feature Management to access this functionality."
    >
      {/* Rest of the existing content remains the same */}
    </RouteGuard>
  )
}
