export const NOTES_MAX = 300

export function validateTrip(values) {
  const errors = {}

  if (values.destination.trim().length < 2) {
    errors.destination = 'Enter a destination (at least 2 characters).'
  }

  if (!values.startDate) {
    errors.startDate = 'Choose a start date.'
  }

  if (!values.endDate) {
    errors.endDate = 'Choose an end date.'
  } else if (values.startDate && values.endDate < values.startDate) {
    errors.endDate = 'The end date cannot be before the start date.'
  }

  if (!values.tripType) {
    errors.tripType = 'Choose a trip type.'
  }

  if (values.notes.length > NOTES_MAX) {
    errors.notes = `Notes can have at most ${NOTES_MAX} characters.`
  }

  return errors
}