"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Thermometer, Droplets, Wind, Gauge, MapPin, Clock } from "lucide-react"
import type { WeatherData } from "@/lib/weather-api"

interface CurrentWeatherDisplayProps {
  weather: WeatherData
}

export function CurrentWeatherDisplay({ weather }: CurrentWeatherDisplayProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {weather.city}, {weather.country}
          </div>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {weather.timestamp.toLocaleTimeString()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <Thermometer className="h-8 w-8 text-red-500" />
            <div>
              <p className="text-2xl font-bold">{weather.temperature}°C</p>
              <p className="text-sm text-muted-foreground">Temperature</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <Droplets className="h-8 w-8 text-blue-500" />
            <div>
              <p className="text-2xl font-bold">{weather.humidity}%</p>
              <p className="text-sm text-muted-foreground">Humidity</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <Wind className="h-8 w-8 text-green-500" />
            <div>
              <p className="text-2xl font-bold">{weather.windSpeed} km/h</p>
              <p className="text-sm text-muted-foreground">Wind Speed</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <Gauge className="h-8 w-8 text-purple-500" />
            <div>
              <p className="text-2xl font-bold">{weather.pressure} hPa</p>
              <p className="text-sm text-muted-foreground">Pressure</p>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 rounded-lg bg-muted/30 text-center">
          <p className="text-lg font-medium">{weather.description}</p>
        </div>
      </CardContent>
    </Card>
  )
}
