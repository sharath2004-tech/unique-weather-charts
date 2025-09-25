"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, Target, Zap } from "lucide-react"
import type { PredictionData } from "@/lib/ml-predictions"

interface PredictionDisplayProps {
  predictions: PredictionData[]
  isLoading?: boolean
}

export function PredictionDisplay({ predictions, isLoading = false }: PredictionDisplayProps) {
  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            ML Predictions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-2">Generating predictions...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getModelIcon = (model: string) => {
    switch (model) {
      case "Linear Regression":
        return <TrendingUp className="h-4 w-4" />
      case "Random Forest":
        return <Target className="h-4 w-4" />
      case "Neural Network":
        return <Zap className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return "bg-green-500"
    if (confidence >= 0.8) return "bg-yellow-500"
    return "bg-red-500"
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          ML Weather Predictions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {predictions.map((prediction, index) => (
            <div key={index} className="p-4 rounded-lg border bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getModelIcon(prediction.model)}
                  <span className="font-medium text-sm">{prediction.model}</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  <div className={`w-2 h-2 rounded-full mr-1 ${getConfidenceColor(prediction.confidence)}`} />
                  {Math.round(prediction.confidence * 100)}%
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Temperature</span>
                  <span className="font-medium">{prediction.temperature}°C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Humidity</span>
                  <span className="font-medium">{prediction.humidity}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Pressure</span>
                  <span className="font-medium">{prediction.pressure} hPa</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Wind Speed</span>
                  <span className="font-medium">{prediction.windSpeed} km/h</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
