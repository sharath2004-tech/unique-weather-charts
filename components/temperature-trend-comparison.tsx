"use client"

import { Line, LineChart, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const trendData = [
  { day: "Mon", predicted: 22, actual: 21, historical: 19 },
  { day: "Tue", predicted: 25, actual: 24, historical: 21 },
  { day: "Wed", predicted: 28, actual: 29, historical: 23 },
  { day: "Thu", predicted: 26, actual: 25, historical: 22 },
  { day: "Fri", predicted: 24, actual: 23, historical: 20 },
  { day: "Sat", predicted: 27, actual: null, historical: 24 },
  { day: "Sun", predicted: 29, actual: null, historical: 26 },
]

export function TemperatureTrendComparison() {
  return (
    <Card className="weather-glow">
      <CardHeader>
        <CardTitle>Temperature Trend Analysis</CardTitle>
        <CardDescription>Predicted vs actual vs historical average</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            predicted: {
              label: "Predicted",
              color: "hsl(var(--chart-1))",
            },
            actual: {
              label: "Actual",
              color: "hsl(var(--chart-3))",
            },
            historical: {
              label: "Historical Avg",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ReferenceLine y={24} stroke="rgb(148 163 184)" strokeDasharray="2 2" />
              <Line
                type="monotone"
                dataKey="historical"
                stroke="rgb(6 182 212)"
                strokeWidth={1}
                strokeDasharray="4 4"
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="rgb(14 165 233)"
                strokeWidth={2}
                dot={{ fill: "rgb(14 165 233)", strokeWidth: 2, r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="rgb(34 197 94)"
                strokeWidth={2}
                dot={{ fill: "rgb(34 197 94)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
