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

Screenshots were taken of the finished application at a phone width (about 375–400 px) and a desktop width (1920 px), after the viewport meta tag was added (see section 11). They are stored in docs/screenshots/.

Screen 1. Dashboard, empty state (/)

| Mobile | Desktop |
|---|---|
| ![Mobile dashboard, empty state](screenshots/m1.png) | ![Desktop dashboard, empty state](screenshots/pc1.png) |

With no saved trips, the dashboard shows the "No trips yet" message and a "Create a trip" button, as described in the user journey. On mobile the card spans the full width and the text wraps over two lines. On desktop the content sits in a centred container with a maximum width, and the message fits on one line. The "New trip" action is available in both the app bar and the page header in both layouts.

Screen 2. Create trip, valid input and validation errors (/trips/new)

| Mobile, filled | Mobile, errors | Desktop, errors |
|---|---|---|
| ![Mobile form filled](screenshots/m2.png) | ![Mobile form errors](screenshots/m4.png) | ![Desktop form errors](screenshots/pc2.png) |

The form uses controlled inputs with helper text. Submitting an empty form shows an inline error under every required field (destination, start date, end date, trip type) and marks each field red. The activity chips and the live notes counter (0/300) are visible in both layouts. On mobile all fields are stacked in one column. On desktop the start and end dates sit side by side, so the form is shorter and fits on one screen. This matches the planned centred card.

Screen 3. Dashboard with saved trips (/)

| Mobile | Desktop |
|---|---|
| ![Mobile trips list](screenshots/m5.png) | ![Desktop trips list](screenshots/pc5.png) |

Each TripCard shows the destination, dates with the number of nights, a trip type chip, and a progress bar with derived text such as "4 of 8 packed (50%)". On mobile the cards are stacked in one column. On desktop they use the multi-column grid, so several trips are visible side by side. The progress values are calculated from trip.items and are not stored.

Screen 4. Trip detail, checklist and weather (/trips/:tripId)

| Mobile | Desktop |
|---|---|
| ![Mobile trip detail](screenshots/m3.png) | ![Desktop trip detail](screenshots/pc3.png) |

| Desktop weather panel (close-up) |
|---|
| ![Weather panel](screenshots/pc4.png) |

The detail page shows the destination, dates and overall progress, the "Add an item" form, the checklist grouped by category with per-category counts (for example "Clothing (0/4)"), and the weather panel. Each item has a checkbox, a quantity badge, and edit and delete icon buttons. The weather panel shows the forecast table (min, max, rain), a Refresh button, and suggested items grouped by reason (rain, low temperatures), each with an Add button.

- Mobile: single column. The add-item fields wrap onto two rows, and the weather panel appears below the checklist.
- Desktop: two columns from the medium breakpoint, with the checklist and add-item form on the left and the weather panel on the right. The add-item form fits on one row.

Screen 5. Weather panel states and trip notes (/trips/:tripId)

| State | Mobile | Desktop |
|---|---|---|
| Idle, with notes | ![Mobile idle weather](screenshots/m9.png) | ![Desktop idle weather](screenshots/pc9.png) |
| Error (destination not found) | ![Mobile weather error](screenshots/m6.png) | ![Desktop weather error](screenshots/pc6.png) |
| No forecast for these dates | ![Mobile no forecast](screenshots/m7.png) | ![Desktop no forecast](screenshots/pc7.png) |

The weather panel is optional and starts in the idle state: it shows a short prompt and a "Check weather" button, so no request is made until the user asks for one (Screen 4 shows the success state after the forecast has loaded). Two other states were checked on purpose:

- Error: for a destination that cannot be geocoded ("Illhhaaaa"), the panel shows a red alert with a clear message ("Try a different spelling or a nearby city") and a "Try again" button. The packing list stays fully usable.
- No forecast available: for a trip further than 16 days ahead (Amsterdam, April–November 2027), the panel shows an informational (blue) message instead of an error, with a "Check again" button. This is the extra state described in section 11.

The idle screenshots also show the trip notes. When a trip has notes, a "Notes" card appears below the weather panel on desktop and at the end of the page on mobile. On desktop, the weather and notes cards share the right-hand column, as planned in the interface plan.

Screen 6. Trip not found (/trips/:tripId with an unknown id)

| Mobile | Desktop |
|---|---|
| ![Mobile trip not found](screenshots/m8.png) | ![Desktop trip not found](screenshots/pc8.png) |

Opening a trip id that does not exist shows an in-page "Trip not found" message with a warning alert and a "Back to my trips" button, so the user is never left on a blank page. This covers the second route test in the testing plan (/trips/invalid-id).

Plan versus final result

| Area | Planned | Final result |
|---|---|---|
| Routes | /, /trips/new, /trips/:tripId, * | Implemented as planned; an unknown trip id also shows an in-page "Trip not found" message |
| Dashboard layout | 2–3 column grid on desktop, 1 column on mobile | Implemented with a CSS grid instead of the MUI Grid component |
| Create trip | Centred card, validation, activity chips | Implemented; notes limited to 300 characters with a counter; dates side by side on desktop |
| Trip detail layout | Two columns on desktop, stacked on mobile | Implemented from the medium breakpoint |
| Packing list | Grouped, editable, checkable items | Implemented; items are edited in a dialog and removed with an icon button |
| Progress | Derived percentage | Shown on cards and on the detail page, not stored |
| Weather | Forecast and one-click suggestions | Implemented; forecast window is 16 days instead of 7, with idle, success, error and "no forecast available" states shown in the screenshots |
| Accessibility | Landmarks, labels, contrast, keyboard use | Implemented, plus a skip link, page titles and a darker theme palette after a Lighthouse audit |
| Optional features | Status filter, uncheck all | Not implemented |

The finished application follows the original plan closely. The differences are recorded with reasons in section 11. The main visible ones are the longer weather window, the dialog for editing items, the 300-character notes limit, and the two optional features that were left out.