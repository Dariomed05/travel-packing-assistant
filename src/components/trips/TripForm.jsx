import { useState } from 'react'
import { Box, Button, Chip, FormControl, FormLabel, MenuItem, Stack, TextField } from '@mui/material'
import options from '../../data/tripOptions.json'
import { validateTrip, NOTES_MAX } from '../../utils/validateTrip'

const emptyValues = {
  destination: '',
  startDate: '',
  endDate: '',
  tripType: '',
  activities: [],
  notes: '',
}

const allFields = ['destination', 'startDate', 'endDate', 'tripType', 'notes']

export default function TripForm({ onSubmit, onCancel }) {
  const [values, setValues] = useState(emptyValues)
  const [touched, setTouched] = useState({})

  const errors = validateTrip(values)
  const showError = (field) => Boolean(touched[field] && errors[field])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const toggleActivity = (value) => {
    setValues((prev) => ({
      ...prev,
      activities: prev.activities.includes(value)
        ? prev.activities.filter((activity) => activity !== value)
        : [...prev.activities, value],
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched(Object.fromEntries(allFields.map((field) => [field, true])))
    if (Object.keys(errors).length > 0) return

    onSubmit({
      ...values,
      destination: values.destination.trim(),
      notes: values.notes.trim(),
    })
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate aria-label="Create trip">
      <Stack spacing={3}>
        <TextField
          label="Destination"
          name="destination"
          value={values.destination}
          onChange={handleChange}
          onBlur={() => markTouched('destination')}
          error={showError('destination')}
          helperText={showError('destination') ? errors.destination : 'City or place you are travelling to'}
          required
          fullWidth
        />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            label="Start date"
            name="startDate"
            type="date"
            value={values.startDate}
            onChange={handleChange}
            onBlur={() => markTouched('startDate')}
            error={showError('startDate')}
            helperText={showError('startDate') ? errors.startDate : ' '}
            slotProps={{ inputLabel: { shrink: true } }}
            required
            fullWidth
          />
          <TextField
            label="End date"
            name="endDate"
            type="date"
            value={values.endDate}
            onChange={handleChange}
            onBlur={() => markTouched('endDate')}
            error={showError('endDate')}
            helperText={showError('endDate') ? errors.endDate : ' '}
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { min: values.startDate || undefined },
            }}
            required
            fullWidth
          />
        </Stack>

        <TextField
          select
          label="Trip type"
          name="tripType"
          value={values.tripType}
          onChange={handleChange}
          onBlur={() => markTouched('tripType')}
          error={showError('tripType')}
          helperText={showError('tripType') ? errors.tripType : 'Decides the starter packing list'}
          required
          fullWidth
        >
          {options.tripTypes.map((type) => (
            <MenuItem key={type.value} value={type.value}>
              {type.label}
            </MenuItem>
          ))}
        </TextField>

        <FormControl component="fieldset">
          <FormLabel component="legend" sx={{ mb: 1 }}>
            Planned activities (optional)
          </FormLabel>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {options.activities.map((activity) => {
              const selected = values.activities.includes(activity.value)
              return (
                <Chip
                  key={activity.value}
                  label={activity.label}
                  color={selected ? 'primary' : 'default'}
                  variant={selected ? 'filled' : 'outlined'}
                  onClick={() => toggleActivity(activity.value)}
                  aria-pressed={selected}
                />
              )
            })}
          </Stack>
        </FormControl>

        <TextField
          label="Notes (optional)"
          name="notes"
          value={values.notes}
          onChange={handleChange}
          onBlur={() => markTouched('notes')}
          error={showError('notes')}
          helperText={showError('notes') ? errors.notes : `${values.notes.length}/${NOTES_MAX}`}
          multiline
          minRows={3}
          fullWidth
        />

        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained">
            Create trip
          </Button>
          <Button type="button" onClick={onCancel}>
            Cancel
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}