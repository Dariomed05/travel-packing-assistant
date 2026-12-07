import { Paper, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import TripForm from '../components/trips/TripForm'
import useTrips from '../hooks/useTrips'
import usePageTitle from '../hooks/usePageTitle'
import { generateStarterList } from '../services/packingGenerator'

export default function NewTripPage() {
  usePageTitle('New trip')
  const { dispatch } = useTrips()
  const navigate = useNavigate()

  const handleSubmit = (values) => {
    const trip = {
      id: `trip-${crypto.randomUUID()}`,
      ...values,
      items: generateStarterList(values),
    }
    dispatch({ type: 'ADD_TRIP', payload: trip })
    navigate(`/trips/${trip.id}`)
  }

  return (
    <Paper sx={{ p: { xs: 2, sm: 4 }, maxWidth: 640, mx: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        New trip
      </Typography>
      <TripForm onSubmit={handleSubmit} onCancel={() => navigate('/')} />
    </Paper>
  )
}