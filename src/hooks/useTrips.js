import { useContext } from 'react'
import { TripsContext } from '../context/TripsContext'

export default function useTrips() {
  const context = useContext(TripsContext)
  if (!context) {
    throw new Error('useTrips must be used inside TripsProvider')
  }
  return context
}