Here is the structured list of steps you need to complete based on the image provided:
## Setup & Dataset

* Initialize project with create-next-app (TypeScript, Tailwind, App Router).
* Generate 100 experience objects saving to src/data/experiences.ts.
* Define a TypeScript interface Experience for the data shape.
* Add a ## Design References section to your README.md.

## Pages & Routing

* Create a Home page (/) with a hero section.
* Add a button on Home page navigating to /experiences.
* Create an Explorer page (/experiences) rendering a 100-card grid.
* Create a Detail page (/experiences/[id]) using URL dynamic IDs.
* Create a Favorites page (/favorites) for saved experiences.
* Create a Profile page (/profile) with a mock user profile.

## Search & Filters

* Add a search bar filtering experiences by title.
* Use case-insensitive regex matching for the search term.
* Add a dropdown or button category filter (5 categories).
* Add a destination filter by city or country.
* Store active filters/search terms in URL query parameters.
* Use Next.js useSearchParams and usePathname hooks.
* Pre-fill search/filter inputs from URL on page load.

## Favorites

* Add a toggleable heart icon to each experience card.
* Store favorite IDs in a shared level useState.
* Pass favorite state data down via components props.
* Ensure heart icons visually reflect current favorited state.

## Components & Hooks

* Create components: ExperienceCard, SearchBar, FilterBar, and Navbar.
* Use useEffect in at least one component.
* Sync filtered results or update detail page document titles.
* Create a custom hook (useExperiences or useFilters).
* Encapsulate your main filtering logic inside the hook.

## UI & Quality

* Ensure full mobile and desktop responsive layout design.
* Show a "No results found" message when filters empty.
* Keep the Navbar present on all application pages.
* Style active navigation links using the usePathname hook.

## Important Constraint

* Do not use external state management libraries (Redux, Zustand).
* All state must use React's built-in useState hook.
* Pass your state down strictly via props or custom hooks.

To help you get started, would you like me to generate the TypeScript interface or write the boilerplate code for the custom filtering hook?

