import rules from '../data/weatherRules.json'

const comparators = {
  gte: (value, threshold) => value >= threshold,
  lte: (value, threshold) => value <= threshold,
}

export function summarizeForecast(days) {
  return {
    minTemp: Math.min(...days.map((day) => day.min)),
    maxTemp: Math.max(...days.map((day) => day.max)),
    maxRain: Math.max(...days.map((day) => day.rain)),
  }
}

export function getWeatherSuggestions(days, existingItems) {
  if (days.length === 0) return []

  const summary = summarizeForecast(days)
  const existing = new Set(
    existingItems.map((item) => `${item.category}|${item.name}`.toLowerCase())
  )

  return rules
    .filter((rule) => comparators[rule.operator](summary[rule.metric], rule.threshold))
    .map((rule) => ({
      id: rule.id,
      reason: rule.reason,
      items: rule.items.filter(
        (item) => !existing.has(`${item.category}|${item.name}`.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0)
}