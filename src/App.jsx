import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Typography } from '@mui/material';
import { theme } from './theme/theme';
import { TripsProvider } from './context/TripsContext';
import Layout from './components/Layout';

const HomePlaceholder = () => <Typography variant="h5">My Trips (în lucru)</Typography>;
const NewTripPlaceholder = () => <Typography variant="h5">Create New Trip (în lucru)</Typography>;
const TripDetailPlaceholder = () => <Typography variant="h5">Trip Checklist (în lucru)</Typography>;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TripsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePlaceholder />} />
              <Route path="trips/new" element={<NewTripPlaceholder />} />
              <Route path="trips/:id" element={<TripDetailPlaceholder />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TripsProvider>
    </ThemeProvider>
  );
}