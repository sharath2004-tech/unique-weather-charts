"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const heatmapData = [
  { hour: "00", mon: 18, tue: 16, wed: 19, thu: 17, fri: 20, sat: 22, sun: 21 },
  { hour: "04", mon: 15, tue: 14, wed: 16, thu: 15, fri: 17, sat: 19, sun: 18 },
  { hour: "08", mon: 22, tue: 21, wed: 24, thu: 23, fri: 25, sat: 27, sun: 26 },
  { hour: "12", mon: 28, tue: 27, wed: 30, thu: 29, fri: 31, sat: 33, sun: 32 },
  { hour: "16", mon: 26, tue: 25, wed: 28, thu: 27, fri: 29, sat: 31, sun: 30 },
  { hour: "20", mon: 23, tue: 22, wed: 25, thu: 24, fri: 26, sat: 28, sun: 27 },
]

const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

function getTemperatureColor(temp: number) {
  if (temp < 16) return "bg-blue-500/20 border-blue-500/40"
  if (temp < 20) return "bg-cyan-500/20 border-cyan-500/40"
  if (temp < 24) return "bg-green-500/20 border-green-500/40"
  if (temp < 28) return "bg-yellow-500/20 border-yellow-500/40"
  if (temp < 32) return "bg-orange-500/20 border-orange-500/40"
  return "bg-red-500/20 border-red-500/40"
}

export function WeatherHeatmap() {
  return (
    <Card className="weather-glow">
      <CardHeader>
        <CardTitle>Weekly Temperature Heatmap</CardTitle>
        <CardDescription>Hourly temperature patterns across the week</CardDescription>
        <div className="flex items-center gap-2 text-sm">
          <span>Temperature (°C):</span>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-blue-500/20 border border-blue-500/40"></div>
            <span className="text-xs">Cold</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-green-500/20 border border-green-500/40"></div>
            <span className="text-xs">Mild</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-red-500/20 border border-red-500/40"></div>
            <span className="text-xs">Hot</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-8 gap-2 text-sm font-medium">
            <div></div>
            {dayLabels.map((day) => (
              <div key={day} className="text-center text-muted-foreground">
                {day}
              </div>
            ))}
          </div>

          {heatmapData.map((row) => (
            <div key={row.hour} className="grid grid-cols-8 gap-2">
              <div className="text-sm font-medium text-muted-foreground flex items-center">{row.hour}:00</div>
              {days.map((day) => {
                const temp = row[day as keyof typeof row] as number
                return (
                  <div
                    key={day}
                    className={`h-12 rounded border flex items-center justify-center text-sm font-medium transition-all hover:scale-105 ${getTemperatureColor(temp)}`}
                  >
                    {temp}°
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
