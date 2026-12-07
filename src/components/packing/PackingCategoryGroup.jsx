import { List, Paper, Typography } from '@mui/material'
import PackingItemRow from './PackingItemRow'

export default function PackingCategoryGroup({ category, items, onToggle, onEdit, onRemove }) {
  const packedCount = items.filter((item) => item.packed).length

  return (
    <Paper component="section" sx={{ p: 2 }}>
      <Typography variant="h6" component="h2">
        {category}{' '}
        <Typography component="span" sx={{ color: 'text.secondary' }}>
          ({packedCount}/{items.length})
        </Typography>
      </Typography>
      <List disablePadding>
        {items.map((item) => (
          <PackingItemRow
            key={item.id}
            item={item}
            onToggle={onToggle}
            onEdit={onEdit}
            onRemove={onRemove}
          />
        ))}
      </List>
    </Paper>
  )
}