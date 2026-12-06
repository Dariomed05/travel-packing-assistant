export function getProgress(items) {
  const total = items.length
  const packed = items.filter((item) => item.packed).length
  const percent = total === 0 ? 0 : Math.round((packed / total) * 100)
  return { packed, total, percent }
}