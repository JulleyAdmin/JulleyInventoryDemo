"use client"

import { useTheme } from "next-themes"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Sample data for inventory movement timeline
const timelineData = [
  { date: "Jan", receipts: 65, issues: 42, transfers: 23 },
  { date: "Feb", receipts: 59, issues: 38, transfers: 18 },
  { date: "Mar", receipts: 80, issues: 61, transfers: 25 },
  { date: "Apr", receipts: 81, issues: 50, transfers: 21 },
  { date: "May", receipts: 56, issues: 45, transfers: 15 },
  { date: "Jun", receipts: 55, issues: 48, transfers: 28 },
  { date: "Jul", receipts: 72, issues: 58, transfers: 30 },
]

export function MovementTimelineChart() {
  const { theme } = useTheme()
  const isDark = theme === "dark"

  // Customize colors based on theme
  const textColor = isDark ? "#f8fafc" : "#334155"
  const gridColor = isDark ? "#334155" : "#e2e8f0"

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">Movement Timeline</CardTitle>
        <CardDescription>Inventory movement trends over time</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timelineData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="date"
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
              <Line
                type="monotone"
                dataKey="receipts"
                name="Receipts"
                stroke="#4ade80"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="issues"
                name="Issues"
                stroke="#f97316"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="transfers"
                name="Transfers"
                stroke="#60a5fa"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
