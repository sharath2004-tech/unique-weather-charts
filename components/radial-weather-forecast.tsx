"use client"

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Cloud, Sun, CloudRain } from "lucide-react"

const forecastData = [
  { condition: "Temperature", today: 85, tomorrow: 78, dayAfter: 92 },
  { condition: "Humidity", today: 65, tomorrow: 72, dayAfter: 58 },
  { condition: "Wind Speed", today: 45, tomorrow: 38, dayAfter: 52 },
  { condition: "Pressure", today: 78, tomorrow: 82, dayAfter: 75 },
  { condition: "UV Index", today: 88, tomorrow: 65, dayAfter: 95 },
  { condition: "Visibility", today: 92, tomorrow: 88, dayAfter: 85 },
]

export function RadialWeatherForecast() {
  return (
    <Card className="weather-glow">
      <CardHeader>
        <CardTitle>3-Day Weather Radar</CardTitle>
        <CardDescription>Multi-dimensional forecast comparison</CardDescription>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4 text-chart-4" />
            <span>Today</span>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-chart-1" />
            <span>Tomorrow</span>
          </div>
          <div className="flex items-center gap-2">
            <CloudRain className="h-4 w-4 text-chart-2" />
            <span>Day After</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            today: {
              label: "Today",
              color: "hsl(var(--chart-4))",
            },
            tomorrow: {
              label: "Tomorrow",
              color: "hsl(var(--chart-1))",
            },
            dayAfter: {
              label: "Day After",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={forecastData}>
              <PolarGrid stroke="rgb(30 41 59)" />
              <PolarAngleAxis dataKey="condition" tick={{ fontSize: 12 }} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Radar
                name="Today"
                dataKey="today"
                stroke="rgb(251 191 36)"
                fill="rgb(251 191 36)"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <Radar
                name="Tomorrow"
                dataKey="tomorrow"
                stroke="rgb(14 165 233)"
                fill="rgb(14 165 233)"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <Radar
                name="Day After"
                dataKey="dayAfter"
                stroke="rgb(6 182 212)"
                fill="rgb(6 182 212)"
                fillOpacity={0.1}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
