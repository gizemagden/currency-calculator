import { screen } from '@testing-library/react';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { dailyResponse, pickCurrency, renderWithSettings } from '../test/helpers';
import Chart from './Chart';

// Recharts draws nothing without real layout, so show which points it was given.
vi.mock('../components/charts', () => ({
  default: ({ type, data }: { type: string, data: unknown[] }) => (
    <div data-testid="chart">{`${type}:${data.length}`}</div>
  ),
}));

const setup = () => {
  const get = vi.spyOn(axios, 'get').mockResolvedValue(dailyResponse([1, 10, 20, 40]));
  const user = renderWithSettings(<Chart />);
  const viewRates = () => user.click(screen.getByRole('button', { name: 'View Rates' }));
  return { get, user, viewRates };
};
const chart = () => screen.queryByTestId('chart')?.textContent ?? null;

describe('Chart', () => {
  it('shows the last 30 days', async () => {
    const { viewRates } = setup();
    await viewRates();
    expect(chart()).toBe('Bar:3');
  });

  it('filters by timeframe and can widen it again', async () => {
    const { user, viewRates } = setup();
    await viewRates();
    await user.click(screen.getByText('Last Week', { selector: 'li' }));
    expect(chart()).toBe('Bar:1');
    await user.click(screen.getByText('Last 2 Weeks', { selector: 'li' }));
    expect(chart()).toBe('Bar:2');
    await user.click(screen.getByText('Last 30 Days', { selector: 'li' }));
    expect(chart()).toBe('Bar:3');
  });

  it('switches the chart type', async () => {
    const { user, viewRates } = setup();
    await viewRates();
    await user.click(screen.getByText('Area Chart', { selector: 'li' }));
    expect(chart()).toBe('Area:3');
  });

  it('shows the chart only for the pair it was loaded for', async () => {
    const { user, viewRates } = setup();
    await viewRates();
    await pickCurrency(user, 1, 'GBP');
    expect(chart()).toBeNull();
    await pickCurrency(user, 1, 'EUR');
    expect(chart()).toBe('Bar:3');
  });

  it('shows an error when rates cannot be loaded', async () => {
    const { get, viewRates } = setup();
    get.mockRejectedValue(new Error('offline'));
    await viewRates();
    expect((await screen.findByRole('alert')).textContent).toMatch('Could not reach');
    expect(chart()).toBeNull();
  });
});
