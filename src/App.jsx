import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { theme } from './theme/theme'
import { TripsProvider } from './context/TripsContext'
import Layout from './components/layout/Layout'
import DashboardPage from './pages/DashboardPage'
import NewTripPage from './pages/NewTripPage'
import TripDetailPage from './pages/TripDetailPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TripsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<DashboardPage />} />
              <Route path="trips/new" element={<NewTripPage />} />
              <Route path="trips/:tripId" element={<TripDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TripsProvider>
    </ThemeProvider>
  )
}