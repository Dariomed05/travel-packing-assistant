import { Checkbox, Chip, FormControlLabel, ListItem, Typography } from '@mui/material'

export default function PackingItemRow({ item, onToggle }) {
  return (
    <ListItem disableGutters divider sx={{ justifyContent: 'space-between' }}>
      <FormControlLabel
        sx={{ m: 0, flexGrow: 1 }}
        control={
          <Checkbox checked={item.packed} onChange={() => onToggle(item.id)} />
        }
        label={
          <Typography
            sx={{
              textDecoration: item.packed ? 'line-through' : 'none',
              color: item.packed ? 'text.secondary' : 'text.primary',
            }}
          >
            {item.name}
          </Typography>
        }
      />
      <Chip label={`× ${item.quantity}`} size="small" />
    </ListItem>
  )
}