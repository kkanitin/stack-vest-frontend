// Client-side feature limits. These mirror the server-enforced caps so the UI can
// disable actions and show "NN / MAX" counters before a request is made. The server
// remains the source of truth (e.g. POST /portfolios returns 409 when the cap is hit).
export const MAX_PORTFOLIOS = Number(import.meta.env.VITE_MAX_PORTFOLIOS) || 10;
export const MAX_ASSETS_PER_PORTFOLIO = Number(import.meta.env.VITE_MAX_ASSETS_PER_PORTFOLIO) || 20;

// Text length limits, in characters. Fixed by the API and database, so not configurable.
export const MAX_PORTFOLIO_NAME_LENGTH = 200;
export const MAX_PORTFOLIO_DESCRIPTION_LENGTH = 500;
export const MAX_TRANSACTION_NOTE_LENGTH = 500;
