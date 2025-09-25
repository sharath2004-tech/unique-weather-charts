"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, UserIcon, History, BarChart3, Star } from "lucide-react"
import { CitySearch } from "./city-search"
import { CurrentWeatherDisplay } from "./current-weather-display"
import { ForecastDisplay } from "./forecast-display"
import { PredictionDisplay } from "./prediction-display"
import { WeatherPredictionAccuracy } from "../weather-prediction-accuracy"
import { WeatherMetricsDashboard } from "../weather-metrics-dashboard"
import { TemperatureTrendComparison } from "../temperature-trend-comparison"
import { RadialWeatherForecast } from "../radial-weather-forecast"
import { PredictionPerformanceChart } from "../prediction-performance-chart"
import { WeatherHeatmap } from "../weather-heatmap"
import { ModelComparison } from "../ml/model-comparison"
import { PredictionTimeline } from "../ml/prediction-timeline"
import { UserStatistics } from "../user/user-statistics"
import { UserPreferencesComponent } from "../user/user-preferences"
import { weatherService, type WeatherData, type WeatherForecast } from "@/lib/weather-api"
import { mlEngine, type PredictionData } from "@/lib/ml-predictions"
import { userDataStorage } from "@/lib/user-data-storage"
import { useToast } from "@/hooks/use-toast"

interface WeatherDashboardProps {
  user: any
  onLogout: () => void
}

export function WeatherDashboard({ user, onLogout }: WeatherDashboardProps) {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<WeatherForecast[]>([])
  const [predictions, setPredictions] = useState<PredictionData[]>([])
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const [favoriteLocations, setFavoriteLocations] = useState<string[]>([])
  const [isLoadingWeather, setIsLoadingWeather] = useState(false)
  const [isLoadingPredictions, setIsLoadingPredictions] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    // Load user preferences and data
    const preferences = userDataStorage.getUserPreferences(user.id)
    setFavoriteLocations(preferences.favoriteLocations)

    // Load search history from queries
    const queries = userDataStorage.getWeatherQueries(user.id)
    const recentCities = queries.slice(0, 10).map((q) => q.city)
    setSearchHistory(recentCities)

    // Load default city if set
    if (preferences.defaultCity) {
      handleCitySearch(preferences.defaultCity)
    }
  }, [user.id])

  const handleCitySearch = async (city: string) => {
    setIsLoadingWeather(true)
    setIsLoadingPredictions(true)

    try {
      // Fetch current weather and forecast
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getCurrentWeather(city),
        weatherService.getForecast(city),
      ])

      setCurrentWeather(weatherData)
      setForecast(forecastData)

      // Generate ML predictions
      const predictionData = await mlEngine.getAllModelPredictions(weatherData)
      setPredictions(predictionData)

      userDataStorage.saveWeatherQuery(user.id, city, weatherData, predictionData)

      predictionData.forEach((prediction) => {
        userDataStorage.savePredictionHistory(user.id, city, prediction)
      })

      // Update search history
      const queries = userDataStorage.getWeatherQueries(user.id)
      const recentCities = queries.slice(0, 10).map((q) => q.city)
      setSearchHistory(recentCities)

      toast({
        title: "Weather Data Updated",
        description: `Successfully loaded weather data for ${city}`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch weather data",
        variant: "destructive",
      })
    } finally {
      setIsLoadingWeather(false)
      setIsLoadingPredictions(false)
    }
  }

  const handleQuickSearch = (city: string) => {
    handleCitySearch(city)
  }

  const toggleFavorite = (city: string) => {
    const isFavorite = favoriteLocations.includes(city)
    if (isFavorite) {
      userDataStorage.removeFavoriteLocation(user.id, city)
    } else {
      userDataStorage.addFavoriteLocation(user.id, city)
    }

    const preferences = userDataStorage.getUserPreferences(user.id)
    setFavoriteLocations(preferences.favoriteLocations)

    toast({
      title: isFavorite ? "Removed from Favorites" : "Added to Favorites",
      description: `${city} ${isFavorite ? "removed from" : "added to"} your favorite locations`,
    })
  }

  return (
    <div className="min-h-screen gradient-mesh p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance text-blue-600">Weather Prediction Dashboard</h1>
            <p className="text-lg font-semibold text-green-600">Welcome back, {user.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <UserIcon className="h-4 w-4" />
              {user.email}
            </div>
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Search Section */}
        <div className="space-y-4">
          <CitySearch onSearch={handleCitySearch} isLoading={isLoadingWeather} />

          {/* Current city favorite toggle */}
          {currentWeather && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Current: {currentWeather.city}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFavorite(currentWeather.city)}
                  className="h-6 w-6 p-0"
                >
                  <Star
                    className={`h-4 w-4 ${favoriteLocations.includes(currentWeather.city) ? "fill-yellow-400 text-yellow-400" : ""}`}
                  />
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Access */}
        {(searchHistory.length > 0 || favoriteLocations.length > 0) && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Quick Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {favoriteLocations.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2 flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400" />
                      Favorites
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {favoriteLocations.map((city, index) => (
                        <Button
                          key={index}
                          variant="secondary"
                          size="sm"
                          onClick={() => handleQuickSearch(city)}
                          disabled={isLoadingWeather}
                          className="text-yellow-600"
                        >
                          <Star className="h-3 w-3 mr-1 fill-current" />
                          {city}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {searchHistory.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Recent Searches</p>
                    <div className="flex flex-wrap gap-2">
                      {searchHistory.map((city, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuickSearch(city)}
                          disabled={isLoadingWeather}
                        >
                          {city}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content */}
        {currentWeather ? (
          <Tabs defaultValue="current" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="current">Current Weather</TabsTrigger>
              <TabsTrigger value="predictions">ML Predictions</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="charts">Advanced Charts</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="current" className="space-y-6">
              <CurrentWeatherDisplay weather={currentWeather} />
              <ForecastDisplay forecast={forecast} />
            </TabsContent>

            <TabsContent value="predictions" className="space-y-6">
              <PredictionDisplay predictions={predictions} isLoading={isLoadingPredictions} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <WeatherPredictionAccuracy />
                <PredictionPerformanceChart />
              </div>
              <ModelComparison />
              <PredictionTimeline currentWeather={currentWeather} />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <WeatherMetricsDashboard />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TemperatureTrendComparison />
                <RadialWeatherForecast />
              </div>
            </TabsContent>

            <TabsContent value="charts" className="space-y-6">
              <WeatherHeatmap />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5" />
                      Chart Gallery
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Explore advanced weather visualizations and trend analysis charts.
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Data Export</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Export your weather data and predictions for further analysis.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const data = userDataStorage.exportUserData(user.id)
                        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
                        const url = URL.createObjectURL(blob)
                        const a = document.createElement("a")
                        a.href = url
                        a.download = `weather-data-${new Date().toISOString().split("T")[0]}.json`
                        a.click()
                        URL.revokeObjectURL(url)
                      }}
                    >
                      Export Data
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="profile" className="space-y-6">
              <UserStatistics userId={user.id} />
              <UserPreferencesComponent userId={user.id} />
            </TabsContent>
          </Tabs>
        ) : (
          <Card className="w-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <BarChart3 className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Start Your Weather Analysis</h3>
                <p className="text-muted-foreground max-w-md">
                  Search for a city above to view current weather conditions, forecasts, and AI-powered predictions.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
