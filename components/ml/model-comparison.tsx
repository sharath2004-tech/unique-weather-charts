"use client"

import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Brain, Award, Target } from "lucide-react"

const modelPerformanceData = [
  {
    model: "Linear Regression",
    accuracy: 78,
    speed: 95,
    confidence: 75,
  },
  {
    model: "Random Forest",
    accuracy: 89,
    speed: 82,
    confidence: 87,
  },
  {
    model: "Neural Network",
    accuracy: 94,
    speed: 65,
    confidence: 92,
  },
]

export function ModelComparison() {
  return (
    <Card className="weather-glow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          ML Model Comparison
        </CardTitle>
        <CardDescription>Performance metrics across different prediction models</CardDescription>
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
              color: "hsl(var(--chart-2))",
            },
            confidence: {
              label: "Confidence",
              color: "hsl(var(--chart-3))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={modelPerformanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <XAxis dataKey="model" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="accuracy" fill="var(--color-accuracy)" name="Accuracy %" />
              <Bar dataKey="speed" fill="var(--color-speed)" name="Speed %" />
              <Bar dataKey="confidence" fill="var(--color-confidence)" name="Confidence %" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <Award className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
            <p className="text-sm font-medium">Best Accuracy</p>
            <p className="text-xs text-muted-foreground">Neural Network</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <Target className="h-6 w-6 mx-auto mb-2 text-green-500" />
            <p className="text-sm font-medium">Best Speed</p>
            <p className="text-xs text-muted-foreground">Linear Regression</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <Brain className="h-6 w-6 mx-auto mb-2 text-blue-500" />
            <p className="text-sm font-medium">Best Balance</p>
            <p className="text-xs text-muted-foreground">Random Forest</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
