// Server Component for dashboard data
import { calculateDashboardData } from "@/lib/dashboard/server-data"
import { DashboardClientContent } from "./dashboard-client-content"

export function DashboardServerData() {
  // This runs on the server, pre-calculating expensive data
  const dashboardData = calculateDashboardData()
  
  return <DashboardClientContent initialData={dashboardData} />
}