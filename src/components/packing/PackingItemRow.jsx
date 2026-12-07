import {
  Checkbox,
  Chip,
  FormControlLabel,
  IconButton,
  ListItem,
  Stack,
  Typography,
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

export default function PackingItemRow({ item, onToggle, onEdit, onRemove }) {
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
      <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
        <Chip label={`× ${item.quantity}`} size="small" />
        <IconButton
          size="small"
          onClick={() => onEdit(item)}
          aria-label={`Edit ${item.name}`}
        >
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          color="error"
          onClick={() => onRemove(item)}
          aria-label={`Remove ${item.name}`}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Stack>
    </ListItem>
  )
}