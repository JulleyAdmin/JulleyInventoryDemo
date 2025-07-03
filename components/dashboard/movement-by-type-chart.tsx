"use client"

import { useTheme } from "next-themes"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Sample data for inventory movements by type
const movementData = [
  { name: "Receipts", value: 245, fill: "#4ade80" },
  { name: "Issues", value: 178, fill: "#f97316" },
  { name: "Transfers", value: 92, fill: "#60a5fa" },
  { name: "Returns", value: 53, fill: "#f43f5e" },
  { name: "Adjustments", value: 31, fill: "#a855f7" },
]

export function MovementByTypeChart() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  // Customize colors based on theme
  const textColor = isDark ? "#f8fafc" : "#334155"
  const gridColor = isDark ? "#334155" : "#e2e8f0"

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Movement by Type</CardTitle>
        <CardDescription>Inventory movements by transaction type</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={movementData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: textColor, fontSize: 12 }}
                axisLine={{ stroke: gridColor }}
                tickLine={{ stroke: gridColor }}
              />
              <YAxis
                tick={{ fill: textColor, fontSize: 12 }}
                axisLine={{ stroke: gridColor }}
                tickLine={{ stroke: gridColor }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderColor: gridColor,
                  color: textColor,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 12, color: textColor }} iconSize={10} />
              <Bar dataKey="value" name="Quantity" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
