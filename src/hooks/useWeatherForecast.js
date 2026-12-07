import { useCallback, useEffect, useRef, useState } from 'react'
import { getTripForecast, WeatherError } from '../services/weatherService'

const initialState = { status: 'idle', data: null, error: null }

export default function useWeatherForecast() {
  const [state, setState] = useState(initialState)
  const controllerRef = useRef(null)

  const load = useCallback(async ({ destination, startDate, endDate }) => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setState({ status: 'loading', data: null, error: null })
    try {
      const data = await getTripForecast({ destination, startDate, endDate }, controller.signal)
      setState({ status: 'success', data, error: null })
    } catch (error) {
      if (error.name === 'AbortError') return
      const message =
        error instanceof WeatherError
          ? error.message
          : 'Something went wrong while loading the forecast.'
      setState({ status: 'error', data: null, error: message })
    }
  }, [])

  useEffect(() => () => controllerRef.current?.abort(), [])

  return { ...state, load }
}