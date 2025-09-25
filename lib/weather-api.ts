// No API keys exposed to the client

import { getCurrentWeatherAction, getForecastAction } from "./weather-actions"
import type { WeatherData, WeatherForecast } from "./weather-actions"

export type { WeatherData, WeatherForecast }

class WeatherService {
  async getCurrentWeather(city: string): Promise<WeatherData> {
    return await getCurrentWeatherAction(city)
  }

  async getForecast(city: string): Promise<WeatherForecast[]> {
    return await getForecastAction(city)
  }
}

export const weatherService = new WeatherService()
