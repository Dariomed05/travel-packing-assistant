import { useRef, useState } from 'react'
import { Box, Button, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material'
import categories from '../../data/categories.json'
import { validateItem } from '../../utils/validateItem'

const emptyValues = { name: '', quantity: '1', category: 'Clothing' }

export default function AddItemForm({ onAdd, existingItems }) {
  const [values, setValues] = useState(emptyValues)
  const [touched, setTouched] = useState({})
  const nameInputRef = useRef(null)

  const errors = validateItem(values, existingItems)
  const showError = (field) => Boolean(touched[field] && errors[field])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched({ name: true, quantity: true, category: true })
    if (Object.keys(errors).length > 0) return

    onAdd({
      name: values.name.trim(),
      quantity: Number(values.quantity),
      category: values.category,
    })

    setValues((prev) => ({ ...emptyValues, category: prev.category }))
    setTouched({})
    nameInputRef.current?.focus()
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" component="h2" gutterBottom>
        Add an item
      </Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate aria-label="Add item">
        <Stack
          direction="row"
          spacing={2}
          useFlexGap
          sx={{ flexWrap: 'wrap', alignItems: 'flex-start' }}
        >
          <TextField
            label="Item name"
            name="name"
            value={values.name}
            onChange={handleChange}
            onBlur={() => markTouched('name')}
            error={showError('name')}
            helperText={showError('name') ? errors.name : ' '}
            inputRef={nameInputRef}
            required
            sx={{ flex: '1 1 220px' }}
          />
          <TextField
            label="Quantity"
            name="quantity"
            type="number"
            value={values.quantity}
            onChange={handleChange}
            onBlur={() => markTouched('quantity')}
            error={showError('quantity')}
            helperText={showError('quantity') ? errors.quantity : ' '}
            slotProps={{ htmlInput: { min: 1 } }}
            required
            sx={{ width: 110 }}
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
            sx={{ minWidth: 160 }}
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
          <Button type="submit" variant="contained" sx={{ mt: 1, minWidth: 90 }}>
            Add
          </Button>
        </Stack>
      </Box>
    </Paper>
  )
}