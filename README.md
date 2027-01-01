# Currency Calculator

A single-page web app for converting between currencies and exploring recent exchange-rate trends. Pick a base and target currency and press Convert to get the live rate, with the last 30 days, 2 weeks, or week below it as a bar or area chart that you can download as a PNG.

## Features

- **Convert** – real-time exchange rate between any two supported currencies, with flags and symbols.
- **Chart** – shown on the same page after converting: daily rate history with selectable timeframe (7 / 14 / 30 days) and chart type (bar / area).
- **Popular pairs** – shortcuts on the home page to each pair's own page (`/pair/USD/EUR`).
- **Export** – download the chart as an image.

## Technologies

- **React 19** + **TypeScript** (Context API with a reducer for shared state)
- **React Router 7** – a home page and a page for each currency pair
- **Recharts** – bar and area charts
- **react-select** – currency dropdowns
- **react-currency-flags** – flags
- **html-to-image** – chart PNG export
- **Axios** – HTTP client for the [Alpha Vantage](https://www.alphavantage.co/) API (`CURRENCY_EXCHANGE_RATE`, `FX_DAILY`)
- **Sass (Dart Sass, SCSS)** – styling, with responsive styles
- **Webpack 5**, **Babel** (TypeScript + automatic JSX runtime), **SVGR** – build tooling
- **Vitest** and **React Testing Library** – tests (no API key needed)
- **ESLint 10** (flat config, `typescript-eslint`, `@eslint-react`, `react-hooks`) – linting

## Getting started

1. Get a free API key from https://www.alphavantage.co/support/#api-key.
2. Create `src/api/config.json`:

   ```json
   {
     "apiKey": "123example"
   }
   ```

3. Install and run:

   ```bash
   npm install
   npm start
   ```

   Other scripts:

   ```bash
   npm test           # unit and component tests
   npm run build      # production bundle
   npm run typecheck  # TypeScript 7 type-check
   npm run lint       # ESLint
   ```

   > `typescript` is pinned to 6.x because `typescript-eslint` still needs the TypeScript JS API, which 7.x doesn't ship. TypeScript 7 is installed as `@typescript/native` and runs `typecheck`. Once `typescript-eslint` supports 7, the two can be merged.
