import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material'
import useWeatherForecast from '../../hooks/useWeatherForecast'
import { formatDate } from '../../utils/formatDate'
import { getWeatherSuggestions } from '../../utils/weatherSuggestions'
import WeatherSuggestions from './WeatherSuggestions'

export default function WeatherPanel({ trip, existingItems, onAddItem }) {
  const { status, data, error, load } = useWeatherForecast()

  const handleLoad = () => {
    load({
      destination: trip.destination,
      startDate: trip.startDate,
      endDate: trip.endDate,
    })
  }

  return (
    <Paper component="section" aria-labelledby="weather-title" sx={{ p: 3 }}>
      <Typography variant="h6" component="h2" id="weather-title" gutterBottom>
        Weather forecast
      </Typography>

      <Box aria-live="polite">
        {status === 'idle' && (
          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Check the forecast for {trip.destination} (optional).
            </Typography>
            <Button variant="contained" onClick={handleLoad}>
              Check weather
            </Button>
          </Stack>
        )}

        {status === 'loading' && (
          <Stack direction="row" spacing={2} role="status" sx={{ alignItems: 'center' }}>
            <CircularProgress size={24} />
            <Typography>Loading forecast…</Typography>
          </Stack>
        )}

        {status === 'error' && (
          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Alert severity="error">{error}</Alert>
            <Button variant="outlined" onClick={handleLoad}>
              Try again
            </Button>
          </Stack>
        )}

        {status === 'success' && data.days.length === 0 && (
          <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Alert severity="info">
              No forecast is available for these dates yet. Forecasts only cover the
              next 16 days.
            </Alert>
            <Button variant="outlined" onClick={handleLoad}>
              Check again
            </Button>
          </Stack>
        )}

        {status === 'success' && data.days.length > 0 && (
          <Stack spacing={2}>
            <Typography>
              Forecast for {data.place.name}
              {data.place.country ? `, ${data.place.country}` : ''}
            </Typography>
            <TableContainer>
              <Table size="small" aria-label={`Daily forecast for ${data.place.name}`}>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell align="right">Min</TableCell>
                    <TableCell align="right">Max</TableCell>
                    <TableCell align="right">Rain</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.days.map((day) => (
                    <TableRow key={day.date}>
                      <TableCell>{formatDate(day.date)}</TableCell>
                      <TableCell align="right">{Math.round(day.min)}°C</TableCell>
                      <TableCell align="right">{Math.round(day.max)}°C</TableCell>
                      <TableCell align="right">{day.rain.toFixed(1)} mm</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Button variant="outlined" onClick={handleLoad} sx={{ alignSelf: 'flex-start' }}>
              Refresh
            </Button>

            <Divider />

            <WeatherSuggestions
              suggestions={getWeatherSuggestions(data.days, existingItems)}
              onAdd={onAddItem}
            />
          </Stack>
        )}
      </Box>
    </Paper>
  )
}