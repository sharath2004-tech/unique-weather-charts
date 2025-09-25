"use client"

import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"

const performanceData = [
  { model: "Linear Reg", accuracy: 78, speed: 95, reliability: 82 },
  { model: "Random Forest", accuracy: 89, speed: 72, reliability: 91 },
  { model: "Neural Net", accuracy: 94, speed: 45, reliability: 88 },
  { model: "Ensemble", accuracy: 96, speed: 38, reliability: 95 },
]

export function PredictionPerformanceChart() {
  return (
    <Card className="weather-glow">
      <CardHeader>
        <CardTitle>Model Performance Comparison</CardTitle>
        <CardDescription>Accuracy, speed, and reliability metrics</CardDescription>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-chart-1">
            Accuracy
          </Badge>
          <Badge variant="secondary" className="text-chart-3">
            Speed
          </Badge>
          <Badge variant="secondary" className="text-chart-2">
            Reliability
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            accuracy: {
              label: "Accuracy",
              color: "hsl(var(--chart-1))",
            },
            speed: {
              label: "Speed",
              color: "hsl(var(--chart-3))",
            },
            reliability: {
              label: "Reliability",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="model" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="accuracy" fill="rgb(14 165 233)" radius={[2, 2, 0, 0]} />
              <Bar dataKey="speed" fill="rgb(34 197 94)" radius={[2, 2, 0, 0]} />
              <Bar dataKey="reliability" fill="rgb(6 182 212)" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
