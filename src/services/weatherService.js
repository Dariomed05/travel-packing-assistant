const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

export class WeatherError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

async function getJson(url, signal) {
  let response
  try {
    response = await fetch(url, { signal })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new WeatherError(
      'network',
      'Could not reach the weather service. Check your connection and try again.'
    )
  }

  if (!response.ok) {
    throw new WeatherError('service', 'The weather service returned an error. Try again later.')
  }
  return response.json()
}

export async function findLocation(name, signal) {
  const params = new URLSearchParams({
    name,
    count: '1',
    language: 'en',
    format: 'json',
  })
  const data = await getJson(`${GEOCODING_URL}?${params}`, signal)
  const place = data.results?.[0]

  if (!place) {
    throw new WeatherError(
      'not-found',
      `Could not find "${name}". Try a different spelling or a nearby city.`
    )
  }

  return {
    name: place.name,
    country: place.country,
    latitude: place.latitude,
    longitude: place.longitude,
  }
}

export async function fetchDailyForecast({ latitude, longitude }, signal) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
    timezone: 'auto',
    forecast_days: '16',
  })
  const data = await getJson(`${FORECAST_URL}?${params}`, signal)
  const { time, temperature_2m_max, temperature_2m_min, precipitation_sum } = data.daily

  return time.map((date, index) => ({
    date,
    max: temperature_2m_max[index],
    min: temperature_2m_min[index],
    rain: precipitation_sum[index] ?? 0,
  }))
}

export function pickTripDays(days, startDate, endDate) {
  return days.filter((day) => day.date >= startDate && day.date <= endDate)
}

export async function getTripForecast({ destination, startDate, endDate }, signal) {
  const place = await findLocation(destination, signal)
  const days = await fetchDailyForecast(place, signal)
  return { place, days: pickTripDays(days, startDate, endDate) }
}