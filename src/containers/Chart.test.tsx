import { screen, within } from '@testing-library/react';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { wait } from '../utils/wait';
import { apiResponses, daysAgo, pickCurrency, renderApp } from '../test/helpers';

// Recharts draws nothing without real layout, so show which points it was given.
vi.mock('../components/charts', () => ({
  default: ({ type, data }: { type: string, data: unknown[] }) => (
    <div data-testid="chart">{`${type}:${data.length}`}</div>
  ),
}));

const setup = () => {
  const get = vi.spyOn(axios, 'get').mockImplementation(apiResponses());
  const user = renderApp();
  const convert = () => user.click(screen.getByRole('button', { name: 'Convert' }));
  return { get, user, convert };
};
const chart = () => screen.queryByTestId('chart')?.textContent ?? null;

describe('Chart', () => {
  it('calls both endpoints on Convert and shows the result with the chart', async () => {
    const { get, convert } = setup();
    expect(chart()).toBeNull();
    await convert();
    expect(await screen.findByText('= 2.00 EUR')).toBeTruthy();
    expect(chart()).toBe('Bar:3');
    expect(get.mock.calls.map(([url]) => url.match(/function=(\w+)/)?.[1]))
      .toEqual(['CURRENCY_EXCHANGE_RATE', 'FX_DAILY']);
    // The API blocks requests sent too close together.
    expect(wait).toHaveBeenCalledWith(1100);
  });

  it('keeps the chart when only the amount changes', async () => {
    const { user, convert } = setup();
    await convert();
    await user.type(screen.getByRole('spinbutton'), '5');
    expect(screen.queryByText(/^= /)).toBeNull();
    expect(chart()).toBe('Bar:3');
  });

  it('goes back to 30 days after converting again', async () => {
    const { user, convert } = setup();
    await convert();
    await user.click(screen.getByRole('button', { name: '7 days' }));
    await convert();
    expect(chart()).toBe('Bar:3');
  });

  it('shows the last 30 days', async () => {
    const { convert } = setup();
    await convert();
    expect(chart()).toBe('Bar:3');
  });

  it('filters by timeframe and can widen it again', async () => {
    const { user, convert } = setup();
    await convert();
    await user.click(screen.getByRole('button', { name: '7 days' }));
    expect(chart()).toBe('Bar:1');
    await user.click(screen.getByRole('button', { name: '14 days' }));
    expect(chart()).toBe('Bar:2');
    await user.click(screen.getByRole('button', { name: '30 days' }));
    expect(chart()).toBe('Bar:3');
  });

  it('switches the chart type', async () => {
    const { user, convert } = setup();
    await convert();
    await user.click(screen.getByRole('button', { name: 'Area' }));
    expect(chart()).toBe('Area:3');
    expect(screen.getByRole('button', { name: 'Area' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('shows the chart only for the pair it was loaded for', async () => {
    const { user, convert } = setup();
    await convert();
    await pickCurrency(user, 1, 'GBP');
    expect(chart()).toBeNull();
    await pickCurrency(user, 1, 'EUR');
    expect(chart()).toBe('Bar:3');
  });

  it('still shows the result when only the history fails', async () => {
    const { get, convert } = setup();
    get.mockImplementation(async (url: string) => {
      if (url.includes('FX_DAILY')) throw new Error('offline');
      return apiResponses()(url);
    });
    await convert();
    expect(await screen.findByText('= 2.00 EUR')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toMatch('Could not reach');
    expect(chart()).toBeNull();
  });

  it('shows an error when rates cannot be loaded', async () => {
    const { get, convert } = setup();
    get.mockRejectedValue(new Error('offline'));
    await convert();
    expect((await screen.findByRole('alert')).textContent).toMatch('Could not reach');
    expect(chart()).toBeNull();
  });

  it('offers the charted rates as a table that follows the time range', async () => {
    const { user, convert } = setup();
    await convert();
    const table = await screen.findByRole('table', { name: 'USD to EUR daily rates' });
    expect(within(table).getAllByRole('columnheader').map((cell) => cell.textContent))
      .toEqual(['Date', 'Open', 'High', 'Low', 'Close']);
    expect(within(table).getAllByRole('row')).toHaveLength(4);
    expect(within(table).getByRole('rowheader', { name: daysAgo(1) })).toBeTruthy();
    expect(within(table).getAllByRole('cell').slice(0, 4).map((cell) => cell.textContent))
      .toEqual(['0.9', '0.92', '0.89', '0.91']);

    await user.click(screen.getByRole('button', { name: '7 days' }));
    expect(within(table).getAllByRole('row')).toHaveLength(2);
  });
});
