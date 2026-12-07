import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Paper,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import TripCard from '../components/trips/TripCard'
import useTrips from '../hooks/useTrips'
import usePageTitle from '../hooks/usePageTitle'

export default function DashboardPage() {
  usePageTitle('My trips')
  const { trips, dispatch } = useTrips()
  const [tripToDelete, setTripToDelete] = useState(null)
  const [message, setMessage] = useState('')

  const confirmDelete = () => {
    dispatch({ type: 'DELETE_TRIP', payload: tripToDelete.id })
    setMessage(`Deleted trip to ${tripToDelete.destination}.`)
    setTripToDelete(null)
  }

  return (
    <>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Typography variant="h4" component="h1">
          My trips
        </Typography>
        <Button variant="contained" component={RouterLink} to="/trips/new">
          New trip
        </Button>
      </Stack>

      {trips.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" component="h2" gutterBottom>
            No trips yet
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Create your first trip and get a starter packing list.
          </Typography>
          <Button variant="contained" component={RouterLink} to="/trips/new">
            Create a trip
          </Button>
        </Paper>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
          }}
        >
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onDelete={setTripToDelete} />
          ))}
        </Box>
      )}

      <Dialog
        open={Boolean(tripToDelete)}
        onClose={() => setTripToDelete(null)}
        aria-labelledby="delete-trip-title"
      >
        <DialogTitle id="delete-trip-title">Delete this trip?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            The trip to {tripToDelete?.destination} and its packing list will be
            removed. This cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTripToDelete(null)}>Cancel</Button>
          <Button color="error" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(message)}
        autoHideDuration={4000}
        onClose={() => setMessage('')}
      >
        <Alert severity="success" onClose={() => setMessage('')} variant="filled">
          {message}
        </Alert>
      </Snackbar>
    </>
  )
}