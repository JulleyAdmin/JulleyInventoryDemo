import { Badge } from "@/components/ui/badge"

interface ItemStatusBadgeProps {
  status: "Active" | "Inactive"
}

export function ItemStatusBadge({ status }: ItemStatusBadgeProps) {
  return <Badge variant={status === "Active" ? "default" : "secondary"}>{status}</Badge>
}
