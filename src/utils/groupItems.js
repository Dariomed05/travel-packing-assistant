export function groupByCategory(items) {
  const groups = items.reduce((result, item) => {
    const existing = result[item.category] ?? []
    return { ...result, [item.category]: [...existing, item] }
  }, {})

  return Object.entries(groups)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, categoryItems]) => ({ category, items: categoryItems }))
}