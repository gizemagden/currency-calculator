# Currency Calculator

A single-page web app for converting between currencies and exploring recent exchange-rate trends. Pick a base and target currency to get the live rate, or view the last 30 days, 2 weeks, or week as a bar or area chart and download it as a PNG.

## Features

- **Convert** – real-time exchange rate between any two supported currencies, with flags and symbols.
- **Chart** – daily rate history with selectable timeframe (7 / 14 / 30 days) and chart type (bar / area).
- **Export** – download the chart as an image.

## Technologies

- **React 17** + **TypeScript** (Context API with a reducer for shared state)
- **React Router 6** – client-side routing (`/convert`, `/chart`)
- **Recharts** – bar and area charts
- **react-select**, **react-popper** – currency dropdowns and popovers
- **react-currency-flags**, **currency-symbol-map** – flags and symbols
- **html-to-image** – chart PNG export
- **Axios** – HTTP client for the [Alpha Vantage](https://www.alphavantage.co/) API (`CURRENCY_EXCHANGE_RATE`, `FX_DAILY`)
- **Sass (SCSS)** – styling, with responsive styles
- **Webpack 5**, **Babel**, **ts-loader**, **SVGR** – build tooling
- **ESLint** (`@typescript-eslint`) – linting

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

   To create a production bundle, run `npm run webpack`.
