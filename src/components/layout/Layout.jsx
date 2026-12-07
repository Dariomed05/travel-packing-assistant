import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material'
import { Link as RouterLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          left: 8,
          top: -56,
          zIndex: (theme) => theme.zIndex.tooltip,
          bgcolor: 'background.paper',
          color: 'primary.main',
          px: 2,
          py: 1,
          borderRadius: 1,
          '&:focus': { top: 8 },
        }}
      >
        Skip to main content
      </Box>

      <AppBar position="static" component="header">
        <Toolbar component="nav" aria-label="Main navigation">
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}
          >
            Travel Packing Assistant
          </Typography>
          <Button color="inherit" component={RouterLink} to="/trips/new">
            New trip
          </Button>
        </Toolbar>
      </AppBar>

      <Container component="main" id="main-content" tabIndex={-1} sx={{ py: 3, outline: 'none' }}>
        <Outlet />
      </Container>
    </Box>
  )
}