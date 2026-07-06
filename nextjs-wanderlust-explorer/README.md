# Wanderlust Explorer

Wanderlust Explorer is a Next.js App Router interface that features 100 generated travel experiences with:

- required multi-page navigation (`/`, `/experiences`, `/experiences/[id]`, `/favorites`, `/profile`)
- case-insensitive title search with regex support and safe fallback behavior
- stacked category + destination filters
- URL query synchronization for deep-linkable explorer state
- shared favorites state using React `useState` (no external state library)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` builds the production bundle.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.

## Project Notes

- Data is local and generated in `src/data/experiences.ts`.
- The dataset is deterministic and contains exactly 100 typed `Experience` records.
- Favorites are session-scoped and managed in `src/context/FavoritesContext.tsx`.

## Design References

1. Airbnb experiences browsing patterns
https://www.airbnb.com/experiences
Reason: card-first discovery flow and filtering controls informed the explorer layout.

2. Atlas Obscura travel inspiration pages
https://www.atlasobscura.com/
Reason: adventurous editorial tone inspired category positioning and destination storytelling.

3. Lonely Planet destination guides
https://www.lonelyplanet.com/
Reason: practical destination context influenced detail-page structure and metadata emphasis.
