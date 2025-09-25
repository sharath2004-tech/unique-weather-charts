"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, TrendingUp, TrendingDown } from "lucide-react"
import type { WeatherForecast } from "@/lib/weather-api"

interface ForecastDisplayProps {
  forecast: WeatherForecast[]
}

export function ForecastDisplay({ forecast }: ForecastDisplayProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          5-Day Forecast
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {forecast.map((day, index) => (
            <div key={day.date} className="p-4 rounded-lg bg-muted/50 text-center">
              <p className="font-medium text-sm mb-2">
                {index === 0 ? "Tomorrow" : new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-1">
                  <TrendingUp className="h-4 w-4 text-red-500" />
                  <span className="font-bold">{day.temperature.max}°</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <TrendingDown className="h-4 w-4 text-blue-500" />
                  <span className="text-muted-foreground">{day.temperature.min}°</span>
                </div>
                <p className="text-xs text-muted-foreground">{day.humidity}% humidity</p>
                <p className="text-xs">{day.description}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
