# 🌱 FloraDesk: Nursery Management & Agricultural Weather

FloraDesk is a web application that helps a plant nursery **manage its inventory** and **check the weather in a selected city** to adapt its watering routine.

Until now, the nursery tracked everything on paper, which could lead to counting errors, unexpected stock shortages, and guesswork about when to water. FloraDesk replaces that with a simple, responsive, and accessible interface built with **100% vanilla JavaScript**.

- **Live demo:** https://flora-desk-blush.vercel.app/
- **Project board:** https://medbouhadi03.atlassian.net/jira/software/projects/FD/list?jql=project+%3D+%22FD%22+AND+status+%3D+Done&atlOrigin=eyJpIjoiZTVlOTVlMDFkOTA1NGU5MDg2NTUxM2U1ZThjYjRiNGYiLCJwIjoiaiJ9

---

## ✨ Features

### 📊 Dashboard

- **Total references:** number of different plant types
- **Total stock:** number of individual plants
- **Inventory value:** quantity × price for every plant, in DH
- Calculated using `reduce` and updated after every addition, modification, or deletion

### 🌦️ Weather by city

- Search for a city (Rabat, Agadir, Berkane...) using the Search button or Enter key
- Displays temperature, weather conditions, wind speed, and today's rain probability
- Weather condition icons and descriptions are handled by the `WEATHER_CODES` object
- Displays a **plant-care tip** based on rain probability and temperature
- Uses Font Awesome icons for the plant-care advice
- Shows a loading message while weather data is being retrieved
- Displays clear error messages when a city cannot be found or weather data cannot be loaded

### 🪴 Inventory (CRUD)

- **Read:** 120 starting plants loaded from `plants.json` using the Fetch API and displayed as cards
- **Add:** form inside a native `<dialog>`, with custom validation
- **Modify:** reuse the form with the selected plant's data
- **Delete:** requires confirmation; cancelling leaves the plant unchanged
- **Critical stock badge:** appears when the quantity is 5 or less
- Plants without an image, or with a broken image link, display a placeholder
- All inventory operations happen without reloading the page

### ✅ Form validation

- Validation in real time while typing or changing a field, and again when submitting
- Error messages appear under the corresponding fields
- Invalid submissions are blocked

| Field | Rule | Refused example |
|---|---|---|
| Name / scientific name | Required, not only spaces | `""`, `"   "` |
| Category / exposition / watering | An option must be selected | Placeholder option |
| Quantity | Whole number ≥ 0 | `abc`, `-3`, `4.5` |
| Price | Positive number (> 0) | `-20`, `0` |
| Image URL | Optional, but must be a valid HTTP(S) URL when provided | `image` |

### 🔎 Search, filter & sort

- **Search** by common name or scientific name while typing
- **Filter** plants by category
- **Sort** by name (A–Z / Z–A), price (low to high / high to low), or quantity
- Combine search, category filtering, and sorting
- **Empty state:** displays a message when no plants match the search or filters

### ♿ Accessibility & responsive design

- Semantic HTML structure using elements such as `header`, `nav`, `main`, `section`, `article`, and `footer`
- Labels connected to their form fields using `for` and `id`
- `aria-live` regions for dynamic messages
- Native HTML `<dialog>` elements for forms and deletion confirmation
- Keyboard navigation using Tab and keyboard-accessible controls
- Responsive layouts tested at **375px, 768px, and 1440px**
- Flexbox and CSS Grid for layout

---

## 🛠️ Technologies

| Technology | Use |
|---|---|
| HTML5 | Semantic structure and native `<dialog>` elements |
| Tailwind CSS v4 | Styling and responsive layouts |
| Vanilla JavaScript (ES6+ modules) | Application logic without a JavaScript framework |
| Fetch API + `async` / `await` | Loading `plants.json` and requesting weather data |
| [Open-Meteo](https://open-meteo.com/) | Geocoding and weather forecast (free, no API key) |
| Font Awesome Free | Icons for plant-care advice |
| Vite | Development server and production build |

Array methods used: `map`, `filter`, `reduce`, `find`, `findIndex`, and `sort`.

---

## 📂 Project structure

```text
FloraDesk/
├── public/
│   ├── data/
│   │   └── plants.json        → starting inventory (120 plants)
│   └── favicon.ico
├── src/
│   ├── main.js                → starts the app and loads the plants
│   ├── style.css              → Tailwind import and theme styles
│   ├── api/
│   │   ├── plants.js          → fetches plants.json
│   │   └── weather.js         → Open-Meteo geocoding and weather requests
│   ├── state/
│   │   └── plants.js          → inventory state and CRUD operations
│   ├── dom/
│   │   └── elements.js        → references to HTML elements
│   ├── utils/
│   │   ├── validation.js      → form validation rules
│   │   └── weathercodes.js    → weather codes, labels, and icons
│   └── ui/
│       ├── dashboard.js       → dashboard statistics
│       ├── weather.js         → weather widget and plant-care advice
│       ├── plantCards.js      → plant cards and stock badge
│       ├── plantSearch.js     → search, category filter, and sorting
│       ├── plantForm.js       → add/edit form and validation
│       └── plantDelete.js     → deletion confirmation
├── index.html
├── package.json
└── vite.config.js
```

### How the parts work together

```text
user action (click, typing)
        ↓
ui/ files handle the interaction
        ↓
state/plants.js updates the inventory
        ↓
the UI is refreshed
        ↓
updateDashboard() recalculates the KPIs
```

The `api/` folder handles requests to external data sources. The `ui/` folder handles the different parts of the interface, while `state/` manages the inventory data.

---

## 🌐 Weather API

Weather information is retrieved through two Open-Meteo API requests, without an API key:

1. **City → coordinates** ([Geocoding API](https://open-meteo.com/en/docs/geocoding-api))

   ```text
   https://geocoding-api.open-meteo.com/v1/search?name=Agadir&count=1
   ```

2. **Coordinates → weather** ([Forecast API](https://open-meteo.com/en/docs))

   ```text
   https://api.open-meteo.com/v1/forecast?latitude=30.42&longitude=-9.6&current=temperature_2m,weather_code,wind_speed_10m&daily=precipitation_probability_max&forecast_days=1&timezone=auto
   ```

The application uses the coordinates returned by the geocoding request to retrieve weather information.

If the geocoding result is empty, a city-not-found message is displayed. Network or API errors are also handled with a message in the page.

---

## 🚀 Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm

### Installation

```bash
git clone https://github.com/0xm3d/FloraDesk.git
cd FloraDesk
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

### Production build

```bash
npm run build
npm run preview
```

The production build is generated in the `dist/` folder.

---

## 🧪 Test scenarios

| Test | Expected result |
|---|---|
| Open the app | The 120 plants from `plants.json` appear and dashboard KPIs are calculated |
| Empty name, price `-20`, quantity `abc` | Submission is blocked and validation messages appear |
| Add Menthe Verte, price 15 DH, quantity 8 | The plant appears and dashboard values update |
| Change its quantity to 4 | The critical-stock badge appears |
| Delete → Cancel, then Delete → Confirm | The plant remains after cancellation and disappears after confirmation |
| Weather: Agadir → Berkane | The weather information and plant-care advice update for the selected city |
| DevTools → Offline → search a city | An error message appears in the page without crashing the application |
| Search `xyz123` | An empty-state message appears |
| Select a category + sort by price high to low | Only plants from that category appear, in descending price order |
| Resize to 375px, 768px, and 1440px | The layout adapts to each viewport |
| Navigate using the keyboard | Interactive elements can be reached and used with the keyboard |

---

## 📝 Notes

- The inventory is kept **in memory**. Changes are reset when the page is reloaded.
- New plants receive a unique ID using `Date.now()`.
- Categories and exposition values are stored in French, matching the values in `plants.json`.
- Weather data is retrieved from Open-Meteo and requires an internet connection.

---

## 👤 Author

**0xm3d** — [GitHub](https://github.com/0xm3d)

Project built during the YouCode training program (30/11 – 04/12/2026).
