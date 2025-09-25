"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Settings, Download, Upload, Trash2 } from "lucide-react"
import { userDataStorage, type UserPreferences } from "@/lib/user-data-storage"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

interface UserPreferencesProps {
  userId: string
}

export function UserPreferencesComponent({ userId }: UserPreferencesProps) {
  const [preferences, setPreferences] = useState<UserPreferences>({
    userId,
    temperatureUnit: "celsius",
    notificationsEnabled: true,
    favoriteLocations: [],
    theme: "auto",
  })
  const [newFavorite, setNewFavorite] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    const loadPreferences = () => {
      const userPrefs = userDataStorage.getUserPreferences(userId)
      setPreferences(userPrefs)
    }
    loadPreferences()
  }, [userId])

  const updatePreference = (key: keyof UserPreferences, value: any) => {
    const updatedPrefs = userDataStorage.updateUserPreferences(userId, { [key]: value })
    setPreferences(updatedPrefs)
    toast({
      title: "Preferences Updated",
      description: "Your settings have been saved",
    })
  }

  const addFavoriteLocation = () => {
    if (newFavorite.trim()) {
      const success = userDataStorage.addFavoriteLocation(userId, newFavorite.trim())
      if (success) {
        setPreferences(userDataStorage.getUserPreferences(userId))
        setNewFavorite("")
        toast({
          title: "Location Added",
          description: `${newFavorite} added to favorites`,
        })
      } else {
        toast({
          title: "Already Added",
          description: "This location is already in your favorites",
          variant: "destructive",
        })
      }
    }
  }

  const removeFavoriteLocation = (city: string) => {
    const success = userDataStorage.removeFavoriteLocation(userId, city)
    if (success) {
      setPreferences(userDataStorage.getUserPreferences(userId))
      toast({
        title: "Location Removed",
        description: `${city} removed from favorites`,
      })
    }
  }

  const exportData = () => {
    const data = userDataStorage.exportUserData(userId)
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `weather-app-data-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Data Exported",
      description: "Your weather data has been downloaded",
    })
  }

  const clearAllData = () => {
    if (confirm("Are you sure you want to clear all your data? This action cannot be undone.")) {
      userDataStorage.clearUserData(userId)
      setPreferences({
        userId,
        temperatureUnit: "celsius",
        notificationsEnabled: true,
        favoriteLocations: [],
        theme: "auto",
      })
      toast({
        title: "Data Cleared",
        description: "All your weather data has been removed",
      })
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            User Preferences
          </CardTitle>
          <CardDescription>Customize your weather app experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="temperature-unit">Temperature Unit</Label>
              <Select
                value={preferences.temperatureUnit}
                onValueChange={(value: "celsius" | "fahrenheit") => updatePreference("temperatureUnit", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="celsius">Celsius (°C)</SelectItem>
                  <SelectItem value="fahrenheit">Fahrenheit (°F)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <Select
                value={preferences.theme}
                onValueChange={(value: "light" | "dark" | "auto") => updatePreference("theme", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="notifications"
              checked={preferences.notificationsEnabled}
              onCheckedChange={(checked) => updatePreference("notificationsEnabled", checked)}
            />
            <Label htmlFor="notifications">Enable notifications</Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="default-city">Default City</Label>
            <Input
              id="default-city"
              placeholder="Enter default city"
              value={preferences.defaultCity || ""}
              onChange={(e) => updatePreference("defaultCity", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Favorite Locations</CardTitle>
          <CardDescription>Quick access to your most searched cities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add favorite city"
              value={newFavorite}
              onChange={(e) => setNewFavorite(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addFavoriteLocation()}
            />
            <Button onClick={addFavoriteLocation}>Add</Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {preferences.favoriteLocations.map((city) => (
              <div key={city} className="flex items-center gap-1 bg-muted px-3 py-1 rounded-md">
                <span className="text-sm">{city}</span>
                <Button variant="ghost" size="sm" className="h-4 w-4 p-0" onClick={() => removeFavoriteLocation(city)}>
                  ×
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Export, import, or clear your weather data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={exportData}>
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" disabled>
              <Upload className="h-4 w-4 mr-2" />
              Import Data
            </Button>
            <Button variant="destructive" onClick={clearAllData}>
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
