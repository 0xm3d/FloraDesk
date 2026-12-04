# 🌱 FloraDesk: Nursery Management & Agricultural Weather

FloraDesk is a web application that helps a plant nursery **manage its inventory** and **check the weather in its city** to adapt watering.

Until now, the nursery tracked everything on paper, which led to counting errors, surprise stock shortages and guesswork about when to water. FloraDesk replaces that with a simple, responsive and accessible interface built in **100% vanilla JavaScript**.

- **Live demo:** https://flora-desk-blush.vercel.app/
- **Project board:** https://medbouhadi03.atlassian.net/jira/software/projects/FD/list?jql=project+%3D+%22FD%22+AND+status+%3D+Done&atlOrigin=eyJpIjoiZTVlOTVlMDFkOTA1NGU5MDg2NTUxM2U1ZThjYjRiNGYiLCJwIjoiaiJ9

---

## ✨ Features

### 📊 Dashboard
- **Total references**: number of different plant species
- **Total stock**: number of individual plants
- **Inventory value**: `quantity × price` for every plant, in DH
- Calculated with `reduce` and updated instantly after every addition, modification or deletion

### 🌦️ Weather by city
- Type a city (Rabat, Agadir, Berkane…) and press **Search** or **Enter**
- Shows temperature, sky conditions, wind speed, precipitation (mm) and today's rain probability
- A **watering tip** based on the weather (rain, heat, strong wind, cold or normal conditions)
- A **loader** while the data is loading; the search button is disabled during the request
- **Clear error messages** when the city doesn't exist or there's no internet connection
- If two searches are made quickly, only the result of the latest one is shown

### 🪴 Inventory (CRUD)
- **Read:** 120 starting plants loaded from `plants.json` with `fetch` and shown as cards
- **Add:** form in a native `<dialog>`, validated with regular expressions
- **Modify:** the same form, pre-filled with the plant's data
- **Delete:** only after a confirmation dialog (Cancel changes nothing)
- **Critical stock badge** when the quantity is 5 or less
- Plants without an image (or with a broken image link) get a placeholder
- Everything happens **without reloading the page**

### ✅ Form validation
- Validation **in real time** (while typing) **and** when submitting
- The error message appears **under the field**
- On an invalid submit, the cursor moves to the first wrong field

| Field | Rule | Refused example |
|---|---|---|
| Name / scientific name | required, not only spaces | `""`, `"   "` |
| Category / exposition / watering | an option must be chosen | the placeholder option |
| Quantity | whole number ≥ 0 | `abc`, `-3`, `4.5` |
| Price | positive number (> 0) | `-20`, `0` |
| Image URL | optional, but a real `http(s)` URL if filled | `image` |

### 🔎 Search, filter & sort
- **Search** by common name or scientific name, while typing
- **Filter** by category: Aromatic, Interior plant, Fruit tree, Succulent, Ornamental plant
- **Sort** by name (A–Z / Z–A), price (↑ / ↓) or quantity (↑ / ↓)
- The search, filter and sort **stay applied** after adding, editing or deleting a plant
- **Empty state:** a message when nothing matches

### ♿ Accessibility & responsive design
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`
- A `<label for>` on every field, plus `aria-live`, `aria-invalid` and `aria-describedby` for errors
- Native `<dialog>` elements: focus stays inside, **Escape** closes them
- Full keyboard navigation with **Tab**
- Responsive at **375 px, 768 px and 1440 px**, with Flexbox and CSS Grid

---

## 🛠️ Technologies

| Technology | Use |
|---|---|
| HTML5 | Semantic structure, native `<dialog>` |
| Tailwind CSS v4 | Styling and responsive layout |
| Vanilla JavaScript (ES6+ modules) | All the logic: **no framework** |
| Fetch API + `async` / `await` | Loading `plants.json` and calling Open-Meteo |
| [Open-Meteo](https://open-meteo.com/) | Geocoding + weather forecast (free, no API key) |
| Font Awesome Free | Icons for the watering tips |
| Vite | Development server and production build (a build tool, not a framework) |

Array methods used: `map`, `filter`, `reduce`, `find`, `findIndex`, `sort`.

---

## 📂 Project structure

```text
FloraDesk/
├── public/
│   ├── data/
│   │   └── plants.json        → starting inventory (120 plants)
│   └── favicon.ico
├── src/
│   ├── main.js                → starts the app: loads the plants, first render
│   ├── style.css              → Tailwind import + theme colors
│   ├── api/
│   │   ├── plants.js          → fetches plants.json
│   │   └── weather.js         → Open-Meteo: city → coordinates → weather
│   ├── state/
│   │   └── plants.js          → the plants array + add / update / delete
│   ├── dom/
│   │   └── elements.js        → references to the HTML elements
│   ├── utils/
│   │   ├── validation.js      → regex validation rules
│   │   └── weathercodes.js    → weather code → label + emoji
│   └── ui/
│       ├── dashboard.js       → KPIs
│       ├── weather.js         → weather widget + watering advice
│       ├── plantCards.js      → plant cards + critical stock badge
│       ├── plantSearch.js     → search / filter / sort → renderInventory()
│       ├── plantForm.js       → add / edit dialog + validation
│       └── plantDelete.js     → delete confirmation dialog
├── index.html
├── package.json
└── vite.config.js
```

### How the parts work together

```text
user action (click, typing)
        ↓
state/plants.js        → the data changes first
        ↓
renderInventory()      → the grid is redrawn (search, filter and sort kept)
updateDashboard()      → the KPIs are recalculated
```

Only the files in `api/` talk to the outside world (`plants.json` and Open-Meteo). The files in `ui/` each handle one part of the page.

---

## 🌐 Weather API

The weather is loaded in **two calls**, with no API key:

1. **City → coordinates** ([Geocoding API](https://open-meteo.com/en/docs/geocoding-api))
   `https://geocoding-api.open-meteo.com/v1/search?name=Agadir&count=1&language=fr`
2. **Coordinates → weather** ([Forecast API](https://open-meteo.com/en/docs))
   `https://api.open-meteo.com/v1/forecast?latitude=30.42&longitude=-9.6&current=temperature_2m,precipitation,weather_code,wind_speed_10m&daily=precipitation_probability_max&forecast_days=1&timezone=auto`

If the geocoding result is empty, the city doesn't exist and an error message is shown in the page.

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

Then open the URL shown in the terminal (usually <http://localhost:5173>).

### Production build

```bash
npm run build     # creates the dist/ folder
npm run preview   # serves the production build locally
```

---

## 🧪 Test scenario

| Test | Expected result |
|---|---|
| Open the app | The 120 plants from `plants.json` appear, the KPIs are filled |
| Empty name, price `-20`, quantity `abc` | Saving is blocked, a message appears under each field |
| Add "Green Mint", 15 DH, stock 8 | The card appears and the KPIs change immediately |
| Modify a plant's stock to 4 | The **Critical stock** badge appears |
| Delete → Cancel, then Delete → Confirm | Nothing changes, then the plant disappears |
| Weather: Agadir → Berkane | Loader, then the new data and a watering tip |
| DevTools → Offline → search a city | An error message in the page, no crash |
| Search `xyz123` | "No plants match your search or filters." |
| One category + price high to low | Only that category, in the right order |

---

## 📝 Notes

- The inventory is kept **in memory**: changes are reset when the page is reloaded.
- New plants get a unique id with `Date.now()`.
- The categories and expositions are stored in French, exactly as in `plants.json`. Only the text shown in the menus is in English.

---

## 👤 Author

**0xm3d**: [GitHub](https://github.com/0xm3d)

Project built during the Simplon training (30/11 – 04/12/2026).
