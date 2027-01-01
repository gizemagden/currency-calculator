import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { SettingsContextProvider } from '../context';

/** Renders the app's real routes, starting at `path`. */
export const renderApp = (path = '/') => {
  const user = userEvent.setup();
  render(
    <SettingsContextProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </SettingsContextProvider>,
  );
  return user;
};

/** Selects a currency in the "from" (0) or "to" (1) dropdown. */
export const pickCurrency = async (user: ReturnType<typeof userEvent.setup>, index: 0 | 1, code: string) => {
  await user.type(screen.getAllByRole('combobox')[index], `${code}{Enter}`);
};

export const daysAgo = (days: number) => new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);

export const rateResponse = (rate: string) => ({
  data: { 'Realtime Currency Exchange Rate': { '5. Exchange Rate': rate } },
});

export const dailyResponse = (ages: number[]) => ({
  data: {
    'Time Series FX (Daily)': Object.fromEntries(ages.map((age) => [
      daysAgo(age),
      { '1. open': '0.90', '2. high': '0.92', '3. low': '0.89', '4. close': '0.91' },
    ])),
  },
});

/** Answers both endpoints: the live rate and the daily history. */
export const apiResponses = (rate = '2.0', ages = [1, 10, 20, 40]) => async (url: string) =>
  url.includes('FX_DAILY') ? dailyResponse(ages) : rateResponse(rate);
