import templates from '../data/packingTemplates.json'

export function countNights(startDate, endDate) {
  const ms = new Date(endDate) - new Date(startDate)
  return Math.max(0, Math.round(ms / 86400000))
}

function resolveQuantity(template, nights) {
  if (template.perNight) {
    const raw = template.perNight * nights + (template.extra ?? 0)
    return Math.max(1, Math.min(raw, template.max ?? raw))
  }
  return template.quantity ?? 1
}

export function createItem({ name, category, quantity = 1, source = 'user' }) {
  return {
    id: `item-${crypto.randomUUID()}`,
    name,
    category,
    quantity,
    packed: false,
    source,
  }
}

export function generateStarterList({ startDate, endDate, tripType, activities }) {
  const nights = countNights(startDate, endDate)

  const templateGroups = [
    templates.essentials,
    templates.tripTypes[tripType] ?? [],
    ...activities.map((activity) => templates.activities[activity] ?? []),
  ]

  const seen = new Set()
  const items = []

  templateGroups.flat().forEach((template) => {
    const key = `${template.category}|${template.name}`.toLowerCase()
    if (seen.has(key)) return
    seen.add(key)
    items.push(
      createItem({
        name: template.name,
        category: template.category,
        quantity: resolveQuantity(template, nights),
        source: 'rule',
      })
    )
  })

  return items
}