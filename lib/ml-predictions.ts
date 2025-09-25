// Machine Learning prediction engine for weather forecasting
// Simulates ML models like Linear Regression and Random Forest

export interface PredictionData {
  temperature: number
  humidity: number
  pressure: number
  windSpeed: number
  confidence: number
  model: string
  uncertainty?: number
  ensemble?: boolean
}

export interface PredictionComparison {
  actual: number
  predicted: number
  accuracy: number
  timestamp: Date
}

class MLPredictionEngine {
  // Simulate Linear Regression model
  private linearRegressionPredict(currentWeather: any): PredictionData {
    // Simple linear model simulation
    const tempTrend = (Math.random() - 0.5) * 4 // ±2°C variation
    const humidityTrend = (Math.random() - 0.5) * 10 // ±5% variation
    const pressureTrend = (Math.random() - 0.5) * 20 // ±10 hPa variation
    const windTrend = (Math.random() - 0.5) * 6 // ±3 km/h variation

    return {
      temperature: Math.round(currentWeather.temperature + tempTrend),
      humidity: Math.max(0, Math.min(100, currentWeather.humidity + humidityTrend)),
      pressure: Math.round(currentWeather.pressure + pressureTrend),
      windSpeed: Math.max(0, currentWeather.windSpeed + windTrend),
      confidence: 0.75 + Math.random() * 0.2, // 75-95% confidence
      model: "Linear Regression",
    }
  }

  // Simulate Random Forest model
  private randomForestPredict(currentWeather: any): PredictionData {
    // More complex model simulation with better accuracy
    const seasonalFactor = this.getSeasonalFactor()
    const tempTrend = (Math.random() - 0.5) * 3 * seasonalFactor
    const humidityTrend = (Math.random() - 0.5) * 8
    const pressureTrend = (Math.random() - 0.5) * 15
    const windTrend = (Math.random() - 0.5) * 5

    return {
      temperature: Math.round(currentWeather.temperature + tempTrend),
      humidity: Math.max(0, Math.min(100, currentWeather.humidity + humidityTrend)),
      pressure: Math.round(currentWeather.pressure + pressureTrend),
      windSpeed: Math.max(0, currentWeather.windSpeed + windTrend),
      confidence: 0.82 + Math.random() * 0.15, // 82-97% confidence
      model: "Random Forest",
    }
  }

  // Simulate Neural Network model
  private neuralNetworkPredict(currentWeather: any): PredictionData {
    // Advanced model simulation
    const complexPattern = Math.sin(Date.now() / 1000000) * 2
    const tempTrend = complexPattern + (Math.random() - 0.5) * 2.5
    const humidityTrend = (Math.random() - 0.5) * 7
    const pressureTrend = (Math.random() - 0.5) * 12
    const windTrend = (Math.random() - 0.5) * 4

    return {
      temperature: Math.round(currentWeather.temperature + tempTrend),
      humidity: Math.max(0, Math.min(100, currentWeather.humidity + humidityTrend)),
      pressure: Math.round(currentWeather.pressure + pressureTrend),
      windSpeed: Math.max(0, currentWeather.windSpeed + windTrend),
      confidence: 0.88 + Math.random() * 0.1, // 88-98% confidence
      model: "Neural Network",
    }
  }

  async predictWeather(currentWeather: any, model = "Random Forest"): Promise<PredictionData> {
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 500))

    switch (model) {
      case "Linear Regression":
        return this.linearRegressionPredict(currentWeather)
      case "Random Forest":
        return this.randomForestPredict(currentWeather)
      case "Neural Network":
        return this.neuralNetworkPredict(currentWeather)
      default:
        return this.randomForestPredict(currentWeather)
    }
  }

  async getAllModelPredictions(currentWeather: any): Promise<PredictionData[]> {
    const models = ["Linear Regression", "Random Forest", "Neural Network"]
    const predictions = await Promise.all(models.map((model) => this.predictWeather(currentWeather, model)))
    return predictions
  }

  generateAccuracyHistory(): PredictionComparison[] {
    const history: PredictionComparison[] = []
    const now = new Date()

    for (let i = 30; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)

      const actual = 15 + Math.random() * 20 // 15-35°C
      const predicted = actual + (Math.random() - 0.5) * 6 // ±3°C error
      const accuracy = Math.max(0, 100 - Math.abs(actual - predicted) * 5)

      history.push({
        actual: Math.round(actual),
        predicted: Math.round(predicted),
        accuracy: Math.round(accuracy),
        timestamp: date,
      })
    }

    return history
  }

  private getSeasonalFactor(): number {
    const month = new Date().getMonth()
    // Adjust predictions based on season
    if (month >= 2 && month <= 4) return 1.2 // Spring - more variable
    if (month >= 5 && month <= 7) return 0.8 // Summer - more stable
    if (month >= 8 && month <= 10) return 1.1 // Fall - variable
    return 1.3 // Winter - most variable
  }

  async predictWithUncertainty(
    currentWeather: any,
    model = "Random Forest",
  ): Promise<PredictionData & { uncertainty: number }> {
    const prediction = await this.predictWeather(currentWeather, model)

    // Calculate uncertainty based on model type and weather conditions
    let uncertainty = 0.1 // Base uncertainty

    // Higher uncertainty for extreme conditions
    if (currentWeather.temperature > 35 || currentWeather.temperature < -10) {
      uncertainty += 0.15
    }

    // Higher uncertainty for high wind speeds
    if (currentWeather.windSpeed > 25) {
      uncertainty += 0.1
    }

    // Model-specific uncertainty
    switch (model) {
      case "Linear Regression":
        uncertainty += 0.2
        break
      case "Neural Network":
        uncertainty += 0.05
        break
      default: // Random Forest
        uncertainty += 0.1
    }

    return {
      ...prediction,
      uncertainty: Math.min(0.5, uncertainty), // Cap at 50%
    }
  }

  async getEnsemblePrediction(currentWeather: any): Promise<PredictionData & { ensemble: boolean }> {
    const predictions = await this.getAllModelPredictions(currentWeather)

    // Calculate weighted average (Neural Network gets highest weight)
    const weights = { "Linear Regression": 0.2, "Random Forest": 0.4, "Neural Network": 0.4 }

    let weightedTemp = 0,
      weightedHumidity = 0,
      weightedPressure = 0,
      weightedWind = 0,
      weightedConfidence = 0

    predictions.forEach((pred) => {
      const weight = weights[pred.model as keyof typeof weights] || 0.33
      weightedTemp += pred.temperature * weight
      weightedHumidity += pred.humidity * weight
      weightedPressure += pred.pressure * weight
      weightedWind += pred.windSpeed * weight
      weightedConfidence += pred.confidence * weight
    })

    return {
      temperature: Math.round(weightedTemp),
      humidity: Math.round(weightedHumidity),
      pressure: Math.round(weightedPressure),
      windSpeed: Math.round(weightedWind),
      confidence: weightedConfidence,
      model: "Ensemble",
      ensemble: true,
    }
  }

  calculatePredictionQuality(predictions: PredictionData[]): {
    consistency: number
    reliability: number
    coverage: number
  } {
    if (predictions.length === 0) return { consistency: 0, reliability: 0, coverage: 0 }

    // Consistency: How similar are the predictions
    const tempVariance = this.calculateVariance(predictions.map((p) => p.temperature))
    const consistency = Math.max(0, 100 - tempVariance * 10)

    // Reliability: Average confidence
    const reliability = (predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length) * 100

    // Coverage: How many different aspects are covered
    const coverage = predictions.length >= 3 ? 100 : (predictions.length / 3) * 100

    return {
      consistency: Math.round(consistency),
      reliability: Math.round(reliability),
      coverage: Math.round(coverage),
    }
  }

  private calculateVariance(values: number[]): number {
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length
    const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length
    return Math.sqrt(variance)
  }
}

export const mlEngine = new MLPredictionEngine()
