"use client"

import { Area, AreaChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { TrendingUp } from "lucide-react"
import { mlEngine } from "@/lib/ml-predictions"
import { useState, useEffect } from "react"

const WeatherPredictionAccuracy = () => {
  const [accuracyData, setAccuracyData] = useState([
    { day: "Mon", accuracy: 85, confidence: 92 },
    { day: "Tue", accuracy: 88, confidence: 89 },
    { day: "Wed", accuracy: 92, confidence: 95 },
    { day: "Thu", accuracy: 87, confidence: 91 },
    { day: "Fri", accuracy: 94, confidence: 96 },
    { day: "Sat", accuracy: 91, confidence: 93 },
    { day: "Sun", accuracy: 89, confidence: 94 },
  ])

  useEffect(() => {
    const loadAccuracyData = () => {
      const history = mlEngine.generateAccuracyHistory()
      const weekData = history.slice(-7).map((item, index) => ({
        day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index] || `Day ${index + 1}`,
        accuracy: item.accuracy,
        confidence: Math.min(100, item.accuracy + Math.random() * 10),
      }))
      setAccuracyData(weekData)
    }

    loadAccuracyData()
    const interval = setInterval(loadAccuracyData, 30000)
    return () => clearInterval(interval)
  }, [])

  const avgAccuracy = accuracyData.reduce((sum, item) => sum + item.accuracy, 0) / accuracyData.length

  return (
    <Card className="weather-glow">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl">Prediction Accuracy</CardTitle>
            <CardDescription>ML model performance over time</CardDescription>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-chart-3">
            <TrendingUp className="h-4 w-4" />
            +12%
          </div>
        </div>
        <div className="text-3xl font-bold">{avgAccuracy.toFixed(1)}%</div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            accuracy: {
              label: "Accuracy",
              color: "hsl(var(--chart-1))",
            },
            confidence: {
              label: "Confidence",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[200px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={accuracyData}>
              <defs>
                <linearGradient id="accuracyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="rgb(14 165 233)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="rgb(14 165 233)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis hide />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="accuracy"
                stroke="rgb(14 165 233)"
                fill="url(#accuracyGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export { WeatherPredictionAccuracy }
export default WeatherPredictionAccuracy
