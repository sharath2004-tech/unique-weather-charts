"use client"

import { Line, LineChart, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Thermometer, Droplets, Wind, Eye } from "lucide-react"

const temperatureData = [
  { time: "00:00", temp: 18, feels: 16 },
  { time: "04:00", temp: 15, feels: 13 },
  { time: "08:00", temp: 22, feels: 21 },
  { time: "12:00", temp: 28, feels: 30 },
  { time: "16:00", temp: 26, feels: 28 },
  { time: "20:00", temp: 23, feels: 22 },
]

const humidityData = [
  { time: "00:00", humidity: 78 },
  { time: "04:00", humidity: 85 },
  { time: "08:00", humidity: 72 },
  { time: "12:00", humidity: 45 },
  { time: "16:00", humidity: 52 },
  { time: "20:00", humidity: 68 },
]

const windData = [
  { time: "00:00", speed: 12, gust: 18 },
  { time: "04:00", speed: 8, gust: 14 },
  { time: "08:00", speed: 15, gust: 22 },
  { time: "12:00", speed: 18, gust: 28 },
  { time: "16:00", speed: 22, gust: 35 },
  { time: "20:00", speed: 16, gust: 24 },
]

const visibilityData = [
  { time: "00:00", visibility: 8.2 },
  { time: "04:00", visibility: 6.5 },
  { time: "08:00", visibility: 9.8 },
  { time: "12:00", visibility: 12.0 },
  { time: "16:00", visibility: 11.5 },
  { time: "20:00", visibility: 9.2 },
]

export function WeatherMetricsDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="weather-glow">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Thermometer className="h-4 w-4 text-chart-1" />
            <CardTitle className="text-sm">Temperature</CardTitle>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">24°C</span>
            <span className="text-sm text-muted-foreground">feels 26°C</span>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              temp: { label: "Temperature", color: "hsl(var(--chart-1))" },
              feels: { label: "Feels like", color: "hsl(var(--chart-2))" },
            }}
            className="h-[80px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={temperatureData}>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="temp" stroke="rgb(14 165 233)" strokeWidth={2} dot={false} />
                <Line
                  type="monotone"
                  dataKey="feels"
                  stroke="rgb(6 182 212)"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="weather-glow">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-chart-2" />
            <CardTitle className="text-sm">Humidity</CardTitle>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">65%</span>
            <span className="text-sm text-chart-3">↓ 8%</span>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              humidity: { label: "Humidity", color: "hsl(var(--chart-2))" },
            }}
            className="h-[80px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={humidityData}>
                <defs>
                  <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="rgb(6 182 212)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="rgb(6 182 212)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="humidity"
                  stroke="rgb(6 182 212)"
                  fill="url(#humidityGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="weather-glow">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-chart-3" />
            <CardTitle className="text-sm">Wind Speed</CardTitle>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">18</span>
            <span className="text-sm text-muted-foreground">km/h</span>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              speed: { label: "Speed", color: "hsl(var(--chart-3))" },
              gust: { label: "Gusts", color: "hsl(var(--chart-4))" },
            }}
            className="h-[80px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={windData}>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="speed" stroke="rgb(34 197 94)" strokeWidth={2} dot={false} />
                <Line
                  type="monotone"
                  dataKey="gust"
                  stroke="rgb(251 191 36)"
                  strokeWidth={1}
                  strokeDasharray="2 2"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="weather-glow">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-chart-4" />
            <CardTitle className="text-sm">Visibility</CardTitle>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">9.8</span>
            <span className="text-sm text-muted-foreground">km</span>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              visibility: { label: "Visibility", color: "hsl(var(--chart-4))" },
            }}
            className="h-[80px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visibilityData}>
                <defs>
                  <linearGradient id="visibilityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="rgb(251 191 36)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="rgb(251 191 36)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="visibility"
                  stroke="rgb(251 191 36)"
                  fill="url(#visibilityGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
