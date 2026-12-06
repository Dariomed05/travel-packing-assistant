# Project Plan: Travel Packing Assistant

## 1. Initial Idea
Packing for a trip often leads to forgotten essentials or overpacking, especially when trip types, durations, and weather conditions vary. **Travel Packing Assistant** is a focused trip planner for everyday travellers that generates a sensible starter packing list based on destination, dates, trip type, and planned activities, while optionally checking the live weather forecast to suggest weather-specific items. The user always remains in full control of the final list.

This idea was selected because it cleanly combines bundled read-only JSON rules, persistent user data in `localStorage`, and an optional public API (Open-Meteo), while staying focused on a clear, practical user journey.

## 2. Scope
### Must-Have Features
- Create trips with destination, start/end dates, trip type, planned activities, and optional notes.
- Automatically generate a starter packing list from bundled JSON categories and rules (including per-day quantity calculations).
- View all saved trips on a dashboard with derived packing progress percentages.
- Add, edit, remove, categorise, and check off packing items.
- Persist all user trips and checklists in `localStorage`.
- Optional Open-Meteo weather lookup that displays the destination forecast and offers one-click weather item suggestions.
- Responsive Material UI interface with a custom theme and accessible controls.

### Optional / Nice-to-Have Features
- Filter packing list items by status (All / Unpacked / Packed).
- Quick action to uncheck all items in a trip.

### Deliberately Left Out
- User authentication, accounts, or cloud sync.
- Custom backend or database.
- Flight/hotel booking, payments, or chat.

## 3. User Journey
1. User opens the **Dashboard (`/`)**, sees an empty state (or existing saved trips with progress bars), and clicks **New Trip**.
2. On **Create Trip (`/trips/new`)**, the user enters destination, start/end dates, trip type, planned activities, and optional notes. Form validation prevents missing destinations or invalid date ranges.
3. On submit, the app generates a starter packing list from bundled JSON rules, saves the trip to `localStorage`, and redirects to **Trip Detail (`/trips/:tripId`)**.
4. On the Trip Detail screen, the user checks off packed items, adds custom items, edits names/quantities/categories, or removes unneeded items. Completion progress updates automatically.
5. Optionally, the user clicks **Check Weather** to fetch the Open-Meteo forecast and add suggested weather items with one click.
6. Visiting an unknown route displays the **Not Found (`*`)** page with a clear link back to the dashboard.

## 4. Application Structure
### Routes (React Router)
- `/` — `TripsDashboardPage`: Displays saved trips, derived completion progress, delete trip action, and empty state.
- `/trips/new` — `CreateTripPage`: Controlled form with validation to create a new trip.
- `/trips/:tripId` — `TripDetailPage`: Packing checklist grouped by category, progress bar, add/edit/delete items, trip notes, and weather panel.
- `*` — `NotFoundPage`: Useful 404 fallback page with navigation back to `/`.

### Reusable Components
- `AppLayout` & `NavBar`: Semantic header/main layout and responsive navigation.
- `TripCard`: Displays trip summary, dates, type chip, and linear progress bar.
- `TripForm`: Controlled form with validation and selectable activity chips.
- `PackingCategoryGroup`, `PackingItemRow`, `AddItemForm`: Checklist display, inline editing, and item creation.
- `WeatherPanel`: Displays idle, loading, success, and error states plus one-click suggestion chips.

### Shared State & Custom Hooks
- `TripsContext` (`useReducer` + Context): Manages the trips array and immutable updates to nested packing items.
- `useLocalStorage`: Reusable custom Hook for reading/writing JSON safely to `localStorage`.
- `useWeatherForecast`: Custom Hook encapsulating Open-Meteo async states (`idle`, `loading`, `success`, `error`).

## 5. Data Model
### Trip Object Example

    {
      "id": "trip-1710000000000",
      "destination": "Barcelona",
      "startDate": "2026-07-10",
      "endDate": "2026-07-14",
      "tripType": "beach",
      "activities": ["swimming", "photography"],
      "notes": "Remember EU power adapter",
      "items": [
        {
          "id": "item-1",
          "name": "Passport / ID",
          "category": "Documents",
          "quantity": 1,
          "packed": false
        }
      ]
    }

### Relationships
- One `Trip` contains an array of `PackingItem` objects (`items`).
- `packedCount`, `totalCount`, and `progressPercent` are derived from `trip.items` rather than stored separately.

### Validation Rules
- `destination`: Required, minimum 2 non-whitespace characters.
- `startDate` & `endDate`: Required; `endDate` must be on or after `startDate`.
- `tripType`: Required, selected from predefined options (`city`, `beach`, `business`, `hiking`).
- Packing item `name`: Required, non-empty; `quantity`: integer >= 1.

## 6. Data Source
- **Bundled JSON (`src/data/packingTemplates.json`)**: Read-only starter items grouped by essentials, trip type, activities, and weather rules.
- **localStorage**: Persists all user-created trips and item edits under key `travel_packer_trips_v1`.
- **Open-Meteo API (Public, no API key required)**:
  - Geocoding endpoint resolves destination name to latitude/longitude.
  - Forecast endpoint retrieves 7-day min/max temperatures and precipitation.
  - Expected states: `idle` (prompt button), `loading` (progress indicator), `success` (forecast + suggestions), and `error` (clear alert + retry if destination is not found or network fails).

## 7. Interface Plan
### Wireframe Overview
- **Dashboard (`/`)**: Top AppBar with title + "New Trip" button; responsive 2–3 column Grid of TripCards on desktop, 1 column on mobile.
- **Create Trip (`/trips/new`)**: Centered Card with controlled form fields, activity toggle chips, and Submit/Cancel buttons.
- **Trip Detail (`/trips/:tripId`)**: Top header with destination, dates, and overall LinearProgress bar; 2-column layout on desktop (Category-grouped checklist + AddItemForm on the left; WeatherPanel + Notes on the right), stacked vertically on mobile.

### Planned Material UI Components
`AppBar`, `Toolbar`, `Container`, `Grid`, `Card`, `CardContent`, `TextField`, `MenuItem`, `Chip`, `Checkbox`, `IconButton`, `Button`, `LinearProgress`, `CircularProgress`, `Alert`, `Divider`.

## 8. Accessibility Plan
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`).
- Logical heading hierarchy (`h1` per page, followed by `h2`/`h3`).
- Explicit `aria-label` on all icon buttons and item checkboxes.
- Inline validation messages (`error` + `helperText`) on all form inputs.
- `aria-live="polite"` status announcements for weather loading and item updates.
- High-contrast custom MUI theme palette and visible keyboard focus states.

## 9. Testing Plan
- Create a trip with valid data -> verify starter items and per-day quantities (e.g., 4-day trip generates 5 socks/underwear).
- Submit form with empty destination or `endDate < startDate` -> verify validation blocks submission and displays clear errors.
- Add, edit, toggle, and delete items -> verify progress bar recalculates immediately and changes persist after page refresh.
- Fetch weather for a valid city (e.g., "London") -> verify forecast and suggestions appear; test invalid city (e.g., "Xyz12345") -> verify friendly error state.
- Navigate to `/unknown-route` and `/trips/invalid-id` -> verify fallback UI works cleanly.

## 10. Task Breakdown
1. Scaffold Vite project, install dependencies, and write `docs/plan.md`.
2. Create bundled `packingTemplates.json`, `packingGenerator.js`, and `weatherService.js`.
3. Implement `useLocalStorage`, `useWeatherForecast`, and `TripsContext` reducer.
4. Configure MUI theme, `AppLayout`, and React Router routes.
5. Build `TripsDashboardPage` and `CreateTripPage` with validation.
6. Build `TripDetailPage`, checklist components, and `WeatherPanel`.
7. Test desktop/mobile layouts, run `npm run build`, capture screenshots, and finalize `README.md`.

## 11. Changes During Development
*(To be appended as decisions evolve during implementation.)*

## 12. Completion Evidence
*(Desktop and mobile screenshots plus plan vs. final comparison to be added upon completion.)*