import { RouteGuard } from "@/lib/features/route-guard"
import { redirect } from "next/navigation"

export default function InventoryCountRedirect() {
  return <RouteGuard feature="inventoryCount">{redirect("/inventory/count")}</RouteGuard>
}
