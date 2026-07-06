You have been tasked with building an experience explorer for Wanderlust Labs' MVP. The app will be a multi-page React/Next.js interface featuring 100 generated experiences, a clean layout with cards, and searchable URLs so users can easily share pre-filtered views. 
Project Objectives & Tasks 

• Design Phase: Before writing components, research 2–3 real-world user interfaces that feature clean discovery with cards, search bars, and sidebars. Record these in your repository's README under a "Design References" section. 
• Core Functionality: Implement dynamic browsing, searching, and filtering of the 100-experience dataset without full page reloads. 
• URL Integration: Ensure search queries and filter parameters sync directly to the URL (e.g., ), allowing users to land on pre-filtered views. 

If you want, tell me:What specific design or UI libraries (like Tailwind, Material UI, or Framer Motion) are you planning to use?Do you need help setting up the routing architecture for dynamic URL parameters in Next.js?Are you looking for UI layout inspiration from top travel or discovery sites?Let me know how you'd like to start building. 
AI responses may include mistakes.





## Application Architecture Overview
The application is a client-side travel and discovery platform built with React, React Router for navigation, and TypeScript for strict data typing. It utilizes localized component state for managing user preferences and URL query parameters to handle searchable and shareable views.
## Page Routing and Structural Requirements

* Home Page (/): A landing interface focused on conversion. It features a prominent hero section with a primary call-to-action button that routes users directly to the explorer view.
* Explorer Page (/experiences): The central discovery hub. It displays a grid of experience cards accompanied by a search input and two independent dropdown filters for category and destination.
* Detail Page (/experiences/[id]): A dedicated dynamic view for individual items. It extracts the unique identifier from the URL path to look up and present comprehensive details for that specific experience from the local dataset.
* Favorites Page (/favorites): A curated gallery that maps out only the experiences currently saved by the user during their active browsing session.
* Profile Page (/profile): A static user dashboard displaying mock account details alongside a live counter reflecting the total number of saved favorite experiences.

## Search, Filter, and URL Synchronization Behavior
The application relies heavily on sync-on-state logic tied to the browser URL:

* Text Search: Filters the dataset by comparing the user input against experience titles using a case-insensitive regular expression pattern.
* Stacked Filtering: The category dropdown and destination dropdown function completely independently of the search bar. Active filters stack together, narrowing down results only when an item satisfies all three conditions simultaneously.
* State Persistence: The search query and active dropdown selections must instantly reflect in the browser URL as query parameters. Conversely, loading or refreshing the explorer page must parse these URL parameters to pre-fill the input fields and filter the list automatically.

## Data Model and State Management

* The Dataset: Consists of a localized array containing exactly 100 unique experience objects. Every object enforces a strict TypeScript schema requiring an ID, title, text description, a specific category label, a city and country destination string, a numerical price, a numerical rating score, and a placeholder image URL.
* Favorites State: Managed using globalized top-level component state and passed down through properties to child components. Each experience card features a heart icon toggle. Clicking this icon adds or removes the experience from the active favorites array without database persistence.

