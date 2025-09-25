"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, MapPin, Target, Clock } from "lucide-react"
import { userDataStorage } from "@/lib/user-data-storage"
import { useState, useEffect } from "react"

interface UserStatisticsProps {
  userId: string
}

export function UserStatistics({ userId }: UserStatisticsProps) {
  const [stats, setStats] = useState({
    totalQueries: 0,
    uniqueCities: 0,
    averageAccuracy: 0,
    mostSearchedCity: "",
    searchFrequency: {} as { [key: string]: number },
  })

  useEffect(() => {
    const loadStats = () => {
      const userStats = userDataStorage.getUserStatistics(userId)
      setStats(userStats)
    }

    loadStats()
    // Refresh stats every 30 seconds
    const interval = setInterval(loadStats, 30000)
    return () => clearInterval(interval)
  }, [userId])

  const topCities = Object.entries(stats.searchFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Total Searches
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalQueries}</div>
          <p className="text-xs text-muted-foreground">Weather queries made</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Cities Explored
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.uniqueCities}</div>
          <p className="text-xs text-muted-foreground">Different locations</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Target className="h-4 w-4" />
            Prediction Accuracy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.averageAccuracy}%</div>
          <p className="text-xs text-muted-foreground">Average accuracy</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Most Searched
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold truncate">{stats.mostSearchedCity || "N/A"}</div>
          <p className="text-xs text-muted-foreground">Favorite city</p>
        </CardContent>
      </Card>

      {topCities.length > 0 && (
        <Card className="md:col-span-2 lg:col-span-4">
          <CardHeader>
            <CardTitle className="text-lg">Search Frequency</CardTitle>
            <CardDescription>Your most searched cities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {topCities.map(([city, count]) => (
                <Badge key={city} variant="secondary" className="text-sm">
                  {city} ({count})
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
