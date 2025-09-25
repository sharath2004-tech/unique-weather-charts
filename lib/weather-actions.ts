"use server"

// Server Actions for secure weather API calls
// API key is kept on the server and never exposed to the client

export interface WeatherData {
  city: string
  country: string
  temperature: number
  humidity: number
  pressure: number
  windSpeed: number
  description: string
  icon: string
  timestamp: Date
}

export interface WeatherForecast {
  date: string
  temperature: {
    min: number
    max: number
  }
  humidity: number
  description: string
  icon: string
}

export async function getCurrentWeatherAction(city: string): Promise<WeatherData> {
  const apiKey = "4f0517c820f1b4addf7c15e7a91ae886"
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error("Failed to fetch weather data")
  }
  const data = await res.json()
  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    pressure: data.main.pressure,
    windSpeed: data.wind.speed,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    timestamp: new Date(),
  }
}

export async function getForecastAction(city: string): Promise<WeatherForecast[]> {
  const apiKey = "4f0517c820f1b4addf7c15e7a91ae886"
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error("Failed to fetch forecast data")
  }
  const data = await res.json()
  // OpenWeatherMap returns 3-hour interval forecasts; group by day and get min/max per day
  const daily: Record<string, WeatherForecast> = {}
  data.list.forEach((entry: any) => {
    const date = entry.dt_txt.split(" ")[0]
    if (!daily[date]) {
      daily[date] = {
        date,
        temperature: { min: entry.main.temp_min, max: entry.main.temp_max },
        humidity: entry.main.humidity,
        description: entry.weather[0].description,
        icon: entry.weather[0].icon,
      }
    } else {
      daily[date].temperature.min = Math.min(daily[date].temperature.min, entry.main.temp_min)
      daily[date].temperature.max = Math.max(daily[date].temperature.max, entry.main.temp_max)
    }
  })
  // Return next 5 days
  return Object.values(daily).slice(0, 5)
}

function getCityBaseTemperature(city: string): number {
  const cityTemps: Record<string, number> = {
    "new york": 15,
    london: 12,
    tokyo: 18,
    sydney: 22,
    moscow: 5,
    dubai: 30,
    mumbai: 28,
    paris: 14,
    berlin: 10,
    toronto: 8,
  }

  return cityTemps[city.toLowerCase()] || 20
}

function getCityCountry(city: string): string {
  const cityCountries: Record<string, string> = {
    "new york": "US",
    london: "GB",
    tokyo: "JP",
    sydney: "AU",
    moscow: "RU",
    dubai: "AE",
    mumbai: "IN",
    paris: "FR",
    berlin: "DE",
    toronto: "CA",
  }

  return cityCountries[city.toLowerCase()] || "Unknown"
}

function getWeatherDescription(): string {
  const descriptions = [
    "Clear sky",
    "Few clouds",
    "Scattered clouds",
    "Broken clouds",
    "Light rain",
    "Moderate rain",
    "Partly cloudy",
    "Overcast",
  ]
  return descriptions[Math.floor(Math.random() * descriptions.length)]
}

function getWeatherIcon(): string {
  const icons = ["01d", "02d", "03d", "04d", "09d", "10d", "11d", "13d"]
  return icons[Math.floor(Math.random() * icons.length)]
}
