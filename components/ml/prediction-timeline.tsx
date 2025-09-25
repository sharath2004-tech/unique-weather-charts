"use client"

import { Line, LineChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Clock } from "lucide-react"
import { useState, useEffect } from "react"

interface PredictionTimelineProps {
  currentWeather?: any
}

export function PredictionTimeline({ currentWeather }: PredictionTimelineProps) {
  const [timelineData, setTimelineData] = useState<any[]>([])

  useEffect(() => {
    if (currentWeather) {
      // Generate 24-hour prediction timeline
      const timeline = []
      const now = new Date()

      for (let i = 0; i < 24; i++) {
        const time = new Date(now.getTime() + i * 60 * 60 * 1000)
        const hourlyVariation = Math.sin((i * Math.PI) / 12) * 3 // Natural temperature curve
        const randomVariation = (Math.random() - 0.5) * 2

        timeline.push({
          time: time.getHours().toString().padStart(2, "0") + ":00",
          temperature: Math.round(currentWeather.temperature + hourlyVariation + randomVariation),
          humidity: Math.max(0, Math.min(100, currentWeather.humidity + (Math.random() - 0.5) * 10)),
          pressure: Math.round(currentWeather.pressure + (Math.random() - 0.5) * 5),
        })
      }

      setTimelineData(timeline)
    }
  }, [currentWeather])

  if (!currentWeather || timelineData.length === 0) {
    return (
      <Card className="weather-glow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            24-Hour Prediction Timeline
          </CardTitle>
          <CardDescription>Hourly weather predictions for the next day</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8 text-muted-foreground">
            Search for a city to see hourly predictions
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="weather-glow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          24-Hour Prediction Timeline
        </CardTitle>
        <CardDescription>Hourly weather predictions for the next day</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            temperature: {
              label: "Temperature (°C)",
              color: "hsl(var(--chart-1))",
            },
            humidity: {
              label: "Humidity (%)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timelineData}>
              <XAxis dataKey="time" interval={3} axisLine={false} tickLine={false} />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="var(--color-temperature)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="humidity"
                stroke="var(--color-humidity)"
                strokeWidth={2}
                dot={false}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
