import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material'
import categories from '../../data/categories.json'
import { validateItem } from '../../utils/validateItem'

export default function EditItemDialog({ item, existingItems, onSave, onClose }) {
  const [values, setValues] = useState({
    name: item.name,
    quantity: String(item.quantity),
    category: item.category,
  })
  const [submitted, setSubmitted] = useState(false)

  const errors = validateItem(values, existingItems, item.id)
  const showError = (field) => Boolean(submitted && errors[field])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) return

    onSave({
      name: values.name.trim(),
      quantity: Number(values.quantity),
      category: values.category,
    })
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="edit-item-title">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="edit-item-title">Edit item</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Item name"
              name="name"
              value={values.name}
              onChange={handleChange}
              error={showError('name')}
              helperText={showError('name') ? errors.name : ' '}
              autoFocus
              required
              fullWidth
            />
            <TextField
              label="Quantity"
              name="quantity"
              type="number"
              value={values.quantity}
              onChange={handleChange}
              error={showError('quantity')}
              helperText={showError('quantity') ? errors.quantity : ' '}
              slotProps={{ htmlInput: { min: 1 } }}
              required
              fullWidth
            />
            <TextField
              select
              label="Category"
              name="category"
              value={values.category}
              onChange={handleChange}
              error={showError('category')}
              helperText={showError('category') ? errors.category : ' '}
              required
              fullWidth
            >
              {categories.map((category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}