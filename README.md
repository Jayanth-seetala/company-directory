# Companies Directory

Minimal React + Vite project to satisfy the Frontlines Media frontend assignment.

## Setup (run locally)
1. Ensure Node.js (v16+) and npm are installed.
2. In the project folder, install dependencies:
   ```
   npm install
   ```
3. Run the dev server:
   ```
   npm run dev
   ```
4. Open `http://localhost:5173` (or the URL shown in terminal).

## Notes
- The mock data is in `public/companies.json`.
- Filters: search by name, filter by location and industry.
- Styling uses simple CSS (no Tailwind).
- Deploy to Netlify: build (`npm run build`) then connect the repo or drag the `dist` folder to Netlify deploy UI.

## Files of interest
- `src/App.jsx` — main app and filtering logic
- `src/components/FilterBar.jsx` — inputs and selectors
- `src/components/CompanyCard.jsx` — company card UI
