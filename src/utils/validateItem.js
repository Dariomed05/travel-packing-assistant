export function validateItem(values, existingItems = [], ignoreId = null) {
  const errors = {}
  const name = values.name.trim()

  if (name.length === 0) {
    errors.name = 'Enter an item name.'
  } else {
    const isDuplicate = existingItems.some(
      (item) =>
        item.id !== ignoreId &&
        item.category === values.category &&
        item.name.trim().toLowerCase() === name.toLowerCase()
    )
    if (isDuplicate) {
      errors.name = `"${name}" is already in ${values.category}.`
    }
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