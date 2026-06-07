# Task 2 Acceptance Criteria

## Scope

The product MVP is ready: users can search Pixabay images and load more results with infinite scroll.

## Criteria

- The app uses `VITE_PIXABAY_API_KEY` from `.env`.
- `.env` remains ignored by git.
- Pixabay requests use:
  - `lang=ru`
  - `image_type=photo`
  - `orientation=all`
  - `safesearch=true`
  - `per_page=30`
- Search results are typed with TypeScript.
- The UI includes:
  - search input
  - search button
  - image grid
  - image cards with tags, author, likes, and views
  - Pixabay attribution link
- A toast shows the total number of found images after a successful search.
- Infinite scroll loads the next page without a `Load more` button.
- Empty, loading, error, and end-of-results states are handled.
- Tests cover the app shell and Pixabay API module.
- The project passes:
  - `npm run test`
  - `npm run lint`
  - `npm run build`
