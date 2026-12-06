export function validateItem(values) {
  const errors = {}

  if (values.name.trim().length === 0) {
    errors.name = 'Enter an item name.'
  }

  const quantity = Number(values.quantity)
  if (!Number.isInteger(quantity) || quantity < 1) {
    errors.quantity = 'Quantity must be a whole number, 1 or more.'
  }

  if (!values.category) {
    errors.category = 'Choose a category.'
  }

  return errors
}