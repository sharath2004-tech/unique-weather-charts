// User data storage service for weather app
// Handles search history, predictions, and user preferences

export interface WeatherQuery {
  id: string
  userId: string
  city: string
  timestamp: Date
  weatherData: any
  predictions: any[]
}

export interface UserPreferences {
  userId: string
  temperatureUnit: "celsius" | "fahrenheit"
  defaultCity?: string
  notificationsEnabled: boolean
  favoriteLocations: string[]
  theme: "light" | "dark" | "auto"
}

export interface PredictionHistory {
  id: string
  userId: string
  city: string
  timestamp: Date
  actualWeather?: any
  predictedWeather: any
  accuracy?: number
}

class UserDataStorageService {
  private storagePrefix = "weather-app"

  // Weather Query History
  saveWeatherQuery(userId: string, city: string, weatherData: any, predictions: any[]): WeatherQuery {
    const query: WeatherQuery = {
      id: this.generateId(),
      userId,
      city,
      timestamp: new Date(),
      weatherData,
      predictions,
    }

    const queries = this.getWeatherQueries(userId)
    queries.unshift(query)

    // Keep only last 50 queries
    const limitedQueries = queries.slice(0, 50)
    this.setItem(`${this.storagePrefix}-queries-${userId}`, limitedQueries)

    return query
  }

  getWeatherQueries(userId: string): WeatherQuery[] {
    return this.getItem(`${this.storagePrefix}-queries-${userId}`, [])
  }

  deleteWeatherQuery(userId: string, queryId: string): boolean {
    const queries = this.getWeatherQueries(userId)
    const filteredQueries = queries.filter((q) => q.id !== queryId)

    if (filteredQueries.length !== queries.length) {
      this.setItem(`${this.storagePrefix}-queries-${userId}`, filteredQueries)
      return true
    }
    return false
  }

  // User Preferences
  getUserPreferences(userId: string): UserPreferences {
    const defaultPreferences: UserPreferences = {
      userId,
      temperatureUnit: "celsius",
      notificationsEnabled: true,
      favoriteLocations: [],
      theme: "auto",
    }

    return this.getItem(`${this.storagePrefix}-preferences-${userId}`, defaultPreferences)
  }

  updateUserPreferences(userId: string, preferences: Partial<UserPreferences>): UserPreferences {
    const currentPreferences = this.getUserPreferences(userId)
    const updatedPreferences = { ...currentPreferences, ...preferences, userId }

    this.setItem(`${this.storagePrefix}-preferences-${userId}`, updatedPreferences)
    return updatedPreferences
  }

  // Favorite Locations
  addFavoriteLocation(userId: string, city: string): boolean {
    const preferences = this.getUserPreferences(userId)
    if (!preferences.favoriteLocations.includes(city)) {
      preferences.favoriteLocations.push(city)
      this.updateUserPreferences(userId, preferences)
      return true
    }
    return false
  }

  removeFavoriteLocation(userId: string, city: string): boolean {
    const preferences = this.getUserPreferences(userId)
    const index = preferences.favoriteLocations.indexOf(city)
    if (index > -1) {
      preferences.favoriteLocations.splice(index, 1)
      this.updateUserPreferences(userId, preferences)
      return true
    }
    return false
  }

  // Prediction History
  savePredictionHistory(userId: string, city: string, predictedWeather: any, actualWeather?: any): PredictionHistory {
    const history: PredictionHistory = {
      id: this.generateId(),
      userId,
      city,
      timestamp: new Date(),
      predictedWeather,
      actualWeather,
      accuracy: actualWeather ? this.calculateAccuracy(predictedWeather, actualWeather) : undefined,
    }

    const histories = this.getPredictionHistories(userId)
    histories.unshift(history)

    // Keep only last 100 predictions
    const limitedHistories = histories.slice(0, 100)
    this.setItem(`${this.storagePrefix}-predictions-${userId}`, limitedHistories)

    return history
  }

  getPredictionHistories(userId: string): PredictionHistory[] {
    return this.getItem(`${this.storagePrefix}-predictions-${userId}`, [])
  }

  updatePredictionWithActual(userId: string, predictionId: string, actualWeather: any): boolean {
    const histories = this.getPredictionHistories(userId)
    const prediction = histories.find((h) => h.id === predictionId)

    if (prediction) {
      prediction.actualWeather = actualWeather
      prediction.accuracy = this.calculateAccuracy(prediction.predictedWeather, actualWeather)
      this.setItem(`${this.storagePrefix}-predictions-${userId}`, histories)
      return true
    }
    return false
  }

  // Analytics and Statistics
  getUserStatistics(userId: string): {
    totalQueries: number
    uniqueCities: number
    averageAccuracy: number
    mostSearchedCity: string
    searchFrequency: { [key: string]: number }
  } {
    const queries = this.getWeatherQueries(userId)
    const predictions = this.getPredictionHistories(userId)

    const cityFrequency: { [key: string]: number } = {}
    queries.forEach((query) => {
      cityFrequency[query.city] = (cityFrequency[query.city] || 0) + 1
    })

    const mostSearchedCity = Object.keys(cityFrequency).reduce(
      (a, b) => (cityFrequency[a] > cityFrequency[b] ? a : b),
      "",
    )

    const accuracies = predictions.filter((p) => p.accuracy !== undefined).map((p) => p.accuracy!)
    const averageAccuracy =
      accuracies.length > 0 ? accuracies.reduce((sum, acc) => sum + acc, 0) / accuracies.length : 0

    return {
      totalQueries: queries.length,
      uniqueCities: Object.keys(cityFrequency).length,
      averageAccuracy: Math.round(averageAccuracy),
      mostSearchedCity,
      searchFrequency: cityFrequency,
    }
  }

  // Export/Import Data
  exportUserData(userId: string): {
    queries: WeatherQuery[]
    preferences: UserPreferences
    predictions: PredictionHistory[]
    statistics: any
  } {
    return {
      queries: this.getWeatherQueries(userId),
      preferences: this.getUserPreferences(userId),
      predictions: this.getPredictionHistories(userId),
      statistics: this.getUserStatistics(userId),
    }
  }

  importUserData(userId: string, data: any): boolean {
    try {
      if (data.queries) {
        this.setItem(`${this.storagePrefix}-queries-${userId}`, data.queries)
      }
      if (data.preferences) {
        this.setItem(`${this.storagePrefix}-preferences-${userId}`, data.preferences)
      }
      if (data.predictions) {
        this.setItem(`${this.storagePrefix}-predictions-${userId}`, data.predictions)
      }
      return true
    } catch (error) {
      console.error("Failed to import user data:", error)
      return false
    }
  }

  // Clear all user data
  clearUserData(userId: string): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(`${this.storagePrefix}-queries-${userId}`)
      localStorage.removeItem(`${this.storagePrefix}-preferences-${userId}`)
      localStorage.removeItem(`${this.storagePrefix}-predictions-${userId}`)
    }
  }

  // Private helper methods
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  private calculateAccuracy(predicted: any, actual: any): number {
    if (!predicted || !actual) return 0

    const tempDiff = Math.abs(predicted.temperature - actual.temperature)
    const humidityDiff = Math.abs(predicted.humidity - actual.humidity)

    // Simple accuracy calculation based on temperature and humidity differences
    const tempAccuracy = Math.max(0, 100 - tempDiff * 5)
    const humidityAccuracy = Math.max(0, 100 - humidityDiff * 2)

    return Math.round((tempAccuracy + humidityAccuracy) / 2)
  }

  private setItem(key: string, value: any): void {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error("Failed to save to localStorage:", error)
      }
    }
  }

  private getItem<T>(key: string, defaultValue: T): T {
    if (typeof window !== "undefined") {
      try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue
      } catch (error) {
        console.error("Failed to read from localStorage:", error)
        return defaultValue
      }
    }
    return defaultValue
  }
}

export const userDataStorage = new UserDataStorageService()
