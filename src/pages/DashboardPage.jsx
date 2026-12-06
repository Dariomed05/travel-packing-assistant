import { Typography } from '@mui/material'
import useTrips from '../hooks/useTrips'

export default function DashboardPage() {
  const { trips } = useTrips()
  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        My trips
      </Typography>
      <Typography>Saved trips: {trips.length}</Typography>
    </>
  )
}