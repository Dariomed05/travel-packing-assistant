import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import options from '../../data/tripOptions.json'
import { getProgress } from '../../utils/tripProgress'
import { countNights } from '../../services/packingGenerator'

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function TripCard({ trip, onDelete }) {
  const { packed, total, percent } = getProgress(trip.items)
  const nights = countNights(trip.startDate, trip.endDate)
  const typeLabel =
    options.tripTypes.find((type) => type.value === trip.tripType)?.label ?? trip.tripType

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column' }}>
      <CardActionArea
        component={RouterLink}
        to={`/trips/${trip.id}`}
        sx={{ flexGrow: 1 }}
      >
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            {trip.destination}
          </Typography>
          <Typography color="text.secondary" gutterBottom>
            {formatDate(trip.startDate)} – {formatDate(trip.endDate)} ({nights}{' '}
            {nights === 1 ? 'night' : 'nights'})
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
            <Chip label={typeLabel} size="small" color="primary" variant="outlined" />
          </Stack>
          <LinearProgress
            variant="determinate"
            value={percent}
            aria-label={`Packing progress for ${trip.destination}`}
            sx={{ height: 8, borderRadius: 4 }}
          />
          <Typography variant="body2" sx={{ mt: 1 }}>
            {packed} of {total} packed ({percent}%)
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button
          color="error"
          size="small"
          onClick={() => onDelete(trip)}
          aria-label={`Delete trip to ${trip.destination}`}
        >
          Delete
        </Button>
      </CardActions>
    </Card>
  )
}