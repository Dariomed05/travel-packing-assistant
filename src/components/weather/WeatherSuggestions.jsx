import { Box, Button, List, ListItem, ListItemText, Typography } from '@mui/material'

export default function WeatherSuggestions({ suggestions, onAdd }) {
  if (suggestions.length === 0) {
    return (
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        No more weather-based suggestions. Your list already covers this forecast.
      </Typography>
    )
  }

  return (
    <Box>
      <Typography variant="subtitle1" component="h3" gutterBottom>
        Suggested items
      </Typography>
      {suggestions.map((group) => (
        <Box key={group.id} sx={{ mb: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {group.reason}
          </Typography>
          <List dense disablePadding>
            {group.items.map((item) => (
              <ListItem
                key={`${item.category}-${item.name}`}
                disableGutters
                secondaryAction={
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => onAdd(item)}
                    aria-label={`Add ${item.name} to ${item.category}`}
                  >
                    Add
                  </Button>
                }
              >
                <ListItemText primary={item.name} secondary={item.category} />
              </ListItem>
            ))}
          </List>
        </Box>
      ))}
    </Box>
  )
}