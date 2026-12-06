import { createContext, useReducer, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { tripsReducer, initialState } from './tripsReducer'

export const TripsContext = createContext(null)

const STORAGE_KEY = 'travel_packer_trips_v1'

export function TripsProvider({ children }) {
  const [storedTrips, setStoredTrips] = useLocalStorage(STORAGE_KEY, initialState)
  const [trips, dispatch] = useReducer(tripsReducer, storedTrips)

  useEffect(() => {
    setStoredTrips(trips)
  }, [trips, setStoredTrips])

  return (
    <TripsContext.Provider value={{ trips, dispatch }}>
      {children}
    </TripsContext.Provider>
  )
}