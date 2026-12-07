Project Plan: Travel Packing Assistant


1. Initial Idea

Packing for a trip often leads to forgotten essentials or overpacking, especially when trip types, durations, and weather conditions vary. Travel Packing Assistant is a focused trip planner for everyday travellers that generates a sensible starter packing list based on destination, dates, trip type, and planned activities, while optionally checking the live weather forecast to suggest weather-specific items. The user always remains in full control of the final list.

This idea was selected because it cleanly combines bundled read-only JSON rules, persistent user data in localStorage, and an optional public API (Open-Meteo), while staying focused on a clear, practical user journey.


2. Scope

Must-Have Features

- Create trips with destination, start/end dates, trip type, planned activities, and optional notes.
- Automatically generate a starter packing list from bundled JSON categories and rules (including per-day quantity calculations).
- View all saved trips on a dashboard with derived packing progress percentages.
- Add, edit, remove, categorise, and check off packing items.
- Persist all user trips and checklists in localStorage.
- Optional Open-Meteo weather lookup that displays the destination forecast and offers one-click weather item suggestions.
- Responsive Material UI interface with a custom theme and accessible controls.

Optional / Nice-to-Have Features

- Filter packing list items by status (All / Unpacked / Packed).
- Quick action to uncheck all items in a trip.

Deliberately Left Out

- User authentication, accounts, or cloud sync.
- Custom backend or database.
- Flight/hotel booking, payments, or chat.


3. User Journey

Step 1. User opens the Dashboard (/), sees an empty state (or existing saved trips with progress bars), and clicks New Trip.

Step 2. On Create Trip (/trips/new), the user enters destination, start/end dates, trip type, planned activities, and optional notes. Form validation prevents missing destinations or invalid date ranges.

Step 3. On submit, the app generates a starter packing list from bundled JSON rules, saves the trip to localStorage, and redirects to Trip Detail (/trips/:tripId).

Step 4. On the Trip Detail screen, the user checks off packed items, adds custom items, edits names/quantities/categories, or removes unneeded items. Completion progress updates automatically.

Step 5. Optionally, the user clicks Check Weather to fetch the Open-Meteo forecast and add suggested weather items with one click.

Step 6. Visiting an unknown route displays the Not Found (*) page with a clear link back to the dashboard.


4. Application Structure

Routes (React Router)

- / : TripsDashboardPage. Displays saved trips, derived completion progress, delete trip action, and empty state.
- /trips/new : CreateTripPage. Controlled form with validation to create a new trip.
- /trips/:tripId : TripDetailPage. Packing checklist grouped by category, progress bar, add/edit/delete items, trip notes, and weather panel.
- * : NotFoundPage. Useful 404 fallback page with navigation back to /.

Reusable Components

- AppLayout and NavBar: Semantic header/main layout and responsive navigation.
- TripCard: Displays trip summary, dates, type chip, and linear progress bar.
- TripForm: Controlled form with validation and selectable activity chips.
- PackingCategoryGroup, PackingItemRow, AddItemForm: Checklist display, inline editing, and item creation.
- WeatherPanel: Displays idle, loading, success, and error states plus one-click suggestion chips.

Shared State and Custom Hooks

- TripsContext (useReducer + Context): Manages the trips array and immutable updates to nested packing items.
- useLocalStorage: Reusable custom Hook for reading/writing JSON safely to localStorage.
- useWeatherForecast: Custom Hook encapsulating Open-Meteo async states (idle, loading, success, error).


5. Data Model

Trip Object Example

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

Relationships

- One Trip contains an array of PackingItem objects (items).
- packedCount, totalCount, and progressPercent are derived from trip.items rather than stored separately.

Validation Rules

- destination: Required, minimum 2 non-whitespace characters.
- startDate and endDate: Required; endDate must be on or after startDate.
- tripType: Required, selected from predefined options (city, beach, business, hiking).
- Packing item name: Required, non-empty; quantity: integer >= 1.


6. Data Source

- Bundled JSON (src/data/packingTemplates.json): Read-only starter items grouped by essentials, trip type, activities, and weather rules.
- localStorage: Persists all user-created trips and item edits under key travel_packer_trips_v1.
- Open-Meteo API (public, no API key required):
    Geocoding endpoint resolves destination name to latitude/longitude.
    Forecast endpoint retrieves 7-day min/max temperatures and precipitation.
    Expected states: idle (prompt button), loading (progress indicator), success (forecast + suggestions), and error (clear alert + retry if destination is not found or network fails).


7. Interface Plan

Wireframe Overview

- Dashboard (/): Top AppBar with title + "New Trip" button; responsive 2-3 column Grid of TripCards on desktop, 1 column on mobile.
- Create Trip (/trips/new): Centered Card with controlled form fields, activity toggle chips, and Submit/Cancel buttons.
- Trip Detail (/trips/:tripId): Top header with destination, dates, and overall LinearProgress bar; 2-column layout on desktop (category-grouped checklist + AddItemForm on the left; WeatherPanel + Notes on the right), stacked vertically on mobile.

Planned Material UI Components

AppBar, Toolbar, Container, Grid, Card, CardContent, TextField, MenuItem, Chip, Checkbox, IconButton, Button, LinearProgress, CircularProgress, Alert, Divider.


8. Accessibility Plan

- Semantic HTML landmarks (header, nav, main).
- Logical heading hierarchy (h1 per page, followed by h2/h3).
- Explicit aria-label on all icon buttons and item checkboxes.
- Inline validation messages (error + helperText) on all form inputs.
- aria-live="polite" status announcements for weather loading and item updates.
- High-contrast custom MUI theme palette and visible keyboard focus states.


9. Testing Plan

- Create a trip with valid data and verify starter items and per-day quantities (e.g., a 4-day trip generates 5 socks/underwear).
- Submit the form with an empty destination or endDate before startDate and verify validation blocks submission and displays clear errors.
- Add, edit, toggle, and delete items and verify the progress bar recalculates immediately and changes persist after page refresh.
- Fetch weather for a valid city (e.g., "London") and verify forecast and suggestions appear; test an invalid city (e.g., "Xyz12345") and verify a friendly error state.
- Navigate to /unknown-route and /trips/invalid-id and verify the fallback UI works cleanly.


10. Task Breakdown

Task 1. Scaffold Vite project, install dependencies, and write docs/plan.md.
Task 2. Create bundled packingTemplates.json, packingGenerator.js, and weatherService.js.
Task 3. Implement useLocalStorage, useWeatherForecast, and TripsContext reducer.
Task 4. Configure MUI theme, AppLayout, and React Router routes.
Task 5. Build TripsDashboardPage and CreateTripPage with validation.
Task 6. Build TripDetailPage, checklist components, and WeatherPanel.
Task 7. Test desktop/mobile layouts, run npm run build, capture screenshots, and finalize README.md.


11. Changes During Development

(Decisions that differed from, or added detail to, the original plan above. The original sections are left unchanged.)

- 2026-12-06, Notes length limit: Trip notes are limited to 300 characters, with a live character counter. Reason: keeps the form and trip cards readable and gives the form a second text validation rule beyond the destination.

- 2026-12-06, Missing trip handling: /trips/:tripId shows an in-page "Trip not found" message with a link back to the dashboard when the id does not exist in saved trips. Reason: the * route only catches unknown paths, not valid-looking URLs with a bad id (this was already listed in the testing plan).

- 2026-12-06, Options kept in JSON: Trip types and activities are stored in src/data/tripOptions.json as value/label pairs. The stored value (e.g. city) matches the keys in packingTemplates.json, and the label (e.g. "City break") is shown in the interface. Reason: the form and the packing generator share one source of names, which avoids mismatched strings.

- 2026-12-06, Initial activity list: The activity options are swimming, photography, sightseeing, and camping. Reason: the original plan did not list them; four keeps the rules file small enough to test properly.

- 2026-12-06, Folder cleanup and repository root: Removed unused Vite starter assets, and re-initialised Git inside the project folder so package.json, src/, and docs/ sit at the repository root. Reason: the brief requires a fresh clone to run with npm install and npm run dev.

- 2026-12-07, Duplicate item check: The add-item form rejects an item whose name already exists in the same category (case-insensitive). Reason: found while testing that the same item could be added twice; the starter generator already avoids duplicates, so the form follows the same rule.

- 2026-12-07, Dashboard layout: The trip cards use a CSS grid (Box) instead of the MUI Grid component. Reason: the Grid API differs between MUI versions, and a plain grid gives the same 1/2/3-column responsive layout with less risk.

- 2026-12-07, Helper folder: Small pure functions (validation, progress, grouping, date formatting) live in src/utils. Reason: keeps components focused on rendering and makes the logic easy to test and explain.

- 2026-12-07, Edit and remove items: Items are edited in a dialog and removed with an icon button, both with descriptive aria-labels. Reason: keeps the checklist compact and keyboard accessible; the reducer already supported UPDATE_ITEM and REMOVE_ITEM.

- 2026-12-07, Weather forecast window: The forecast is requested for 16 days from today and filtered to the trip dates. Reason: Open-Meteo only forecasts up to 16 days ahead, so requesting exact trip dates far in the future would fail. Trips outside that window show an informational message instead of an error. This replaces the 7-day forecast mentioned in section 6.

- 2026-12-07, Extra weather state: The weather panel has an additional "no forecast available for these dates" state besides idle, loading, success and error. Reason: a trip that is too far in the future is not an error, and the user should be told why nothing is shown.

- 2026-12-07, Weather code location: Open-Meteo requests live in src/services/weatherService.js and the request state in the useWeatherForecast hook. Reason: keeps API code out of presentation components, as the brief recommends.

- 2026-12-07, Weather suggestions: Suggested items come from rules in src/data/weatherRules.json (rain, cold, hot) compared with the forecast, and are added only when the user presses Add. Items already on the list are not suggested again, and added items are marked source "weather". Reason: keeps the user in control of the final list, and keeps the rules in data rather than code.

- 2026-12-07, Accessibility and layout pass: Added a skip-to-content link, a two-column trip layout from the medium breakpoint (checklist on the left, weather and notes on the right), and made the add-item fields wrap on narrow screens. Reason: keyboard users can bypass the navigation, the desktop layout follows the interface plan, and the form stays usable in the narrower column and on phones.

- 2026-12-07, Trip notes on the detail page: The trip page shows the notes entered in the form, only when notes exist. Reason: the notes were collected but not displayed anywhere, so the field had no visible effect.

- 2026-12-07, Page titles: A usePageTitle hook sets a descriptive document title on every route (the trip page uses the destination). Reason: screen reader users and browser tabs need a title that changes with the page; the hook is small and reusable.

- 2026-12-07, Theme contrast fix: The primary colour was darkened from #1976d2 to #1565c0 and the secondary from #00897b to #00695c. Reason: a Lighthouse accessibility audit reported low contrast for text buttons on the page background; darker colours meet the 4.5:1 ratio.

- 2026-12-07, Optional features not implemented: Filtering the checklist by packed status and the "uncheck all" action were not built. Reason: the must-have features, accessibility and verification were prioritised; the main user journey does not depend on them.

- 2026-12-07, Viewport meta tag: Added <meta name="viewport" content="width=device-width, initial-scale=1.0"> to index.html. Reason: while capturing mobile screenshots the pages were rendered as a scaled-down desktop layout, because the tag was missing; without it the responsive breakpoints do not apply on phones.

12. Completion Evidence

(Desktop and mobile screenshots plus plan vs. final comparison to be added upon completion.)