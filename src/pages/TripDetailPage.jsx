import { useState } from 'react'
import { Alert, Box, Button, LinearProgress, Paper, Snackbar, Stack, Typography } from '@mui/material'
import { Link as RouterLink, useParams } from 'react-router-dom'
import AddItemForm from '../components/packing/AddItemForm'
import EditItemDialog from '../components/packing/EditItemDialog'
import PackingCategoryGroup from '../components/packing/PackingCategoryGroup'
import WeatherPanel from '../components/weather/WeatherPanel'
import useTrips from '../hooks/useTrips'
import usePageTitle from '../hooks/usePageTitle'
import { createItem } from '../services/packingGenerator'
import { formatDate } from '../utils/formatDate'
import { groupByCategory } from '../utils/groupItems'
import { getProgress } from '../utils/tripProgress'

export default function TripDetailPage() {
  const { tripId } = useParams()
  const { trips, dispatch } = useTrips()
  const [message, setMessage] = useState('')
  const [editingItem, setEditingItem] = useState(null)
  const trip = trips.find((candidate) => candidate.id === tripId)

  usePageTitle(trip ? trip.destination : 'Trip not found')

  if (!trip) {
    return (
      <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h4" component="h1">
          Trip not found
        </Typography>
        <Alert severity="warning">
          This trip does not exist. It may have been deleted.
        </Alert>
        <Button variant="contained" component={RouterLink} to="/">
          Back to my trips
        </Button>
      </Stack>
    )
  }

  const { packed, total, percent } = getProgress(trip.items)
  const groups = groupByCategory(trip.items)

  const handleToggle = (itemId) => {
    dispatch({ type: 'TOGGLE_ITEM', tripId: trip.id, itemId })
  }

  const handleAdd = ({ name, quantity, category }) => {
    const item = createItem({ name, quantity, category, source: 'user' })
    dispatch({ type: 'ADD_ITEM', tripId: trip.id, item })
    setMessage(`Added "${name}" to ${category}.`)
  }

  const handleAddSuggestion = ({ name, quantity, category }) => {
    const item = createItem({ name, quantity, category, source: 'weather' })
    dispatch({ type: 'ADD_ITEM', tripId: trip.id, item })
    setMessage(`Added "${name}" from the weather suggestions.`)
  }

  const handleSave = (changes) => {
    dispatch({ type: 'UPDATE_ITEM', tripId: trip.id, itemId: editingItem.id, changes })
    setMessage(`Updated "${changes.name}".`)
    setEditingItem(null)
  }

  const handleRemove = (item) => {
    dispatch({ type: 'REMOVE_ITEM', tripId: trip.id, itemId: item.id })
    setMessage(`Removed "${item.name}".`)
  }

  return (
    <Stack spacing={3}>
      <Button component={RouterLink} to="/" sx={{ alignSelf: 'flex-start' }}>
        ← Back to my trips
      </Button>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" component="h1">
          {trip.destination}
        </Typography>
        <Typography sx={{ color: 'text.secondary', mb: 2 }}>
          {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
        </Typography>
        <LinearProgress
          variant="determinate"
          value={percent}
          aria-label="Packing progress"
          sx={{ height: 10, borderRadius: 5 }}
        />
        <Typography aria-live="polite" sx={{ mt: 1 }}>
          {packed} of {total} packed ({percent}%)
        </Typography>
      </Paper>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          alignItems: 'start',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
        }}
      >
        <Stack spacing={3}>
          <AddItemForm onAdd={handleAdd} existingItems={trip.items} />

          {groups.length === 0 ? (
            <Alert severity="info">This trip has no items yet. Add your first item above.</Alert>
          ) : (
            groups.map((group) => (
              <PackingCategoryGroup
                key={group.category}
                category={group.category}
                items={group.items}
                onToggle={handleToggle}
                onEdit={setEditingItem}
                onRemove={handleRemove}
              />
            ))
          )}
        </Stack>

        <Stack spacing={3}>
          <WeatherPanel
            key={trip.id}
            trip={trip}
            existingItems={trip.items}
            onAddItem={handleAddSuggestion}
          />

          {trip.notes && (
            <Paper component="section" aria-labelledby="notes-title" sx={{ p: 3 }}>
              <Typography variant="h6" component="h2" id="notes-title" gutterBottom>
                Notes
              </Typography>
              <Typography sx={{ whiteSpace: 'pre-wrap' }}>{trip.notes}</Typography>
            </Paper>
          )}
        </Stack>
      </Box>

      {editingItem && (
        <EditItemDialog
          key={editingItem.id}
          item={editingItem}
          existingItems={trip.items}
          onSave={handleSave}
          onClose={() => setEditingItem(null)}
        />
      )}

      <Snackbar open={Boolean(message)} autoHideDuration={3000} onClose={() => setMessage('')}>
        <Alert severity="success" variant="filled" onClose={() => setMessage('')}>
          {message}
        </Alert>
      </Snackbar>
    </Stack>
  )
}