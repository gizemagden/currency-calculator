import { screen } from '@testing-library/react';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { pickCurrency, apiResponses, renderWithSettings } from '../test/helpers';
import Convert from './Convert';

const setup = () => {
  const get = vi.spyOn(axios, 'get').mockImplementation(apiResponses());
  const user = renderWithSettings(<Convert />);
  const amount = screen.getByRole('spinbutton');
  const button = screen.getByRole('button', { name: 'Convert' });
  return { get, user, amount, button };
};

describe('Convert', () => {
  it('converts a decimal amount', async () => {
    const { user, amount, button } = setup();
    await user.clear(amount);
    await user.type(amount, '1.5');
    await user.click(button);
    expect(await screen.findByText('= 3 EUR')).toBeTruthy();
  });

  it('shows a zero result for a zero amount', async () => {
    const { user, amount, button } = setup();
    await user.clear(amount);
    await user.type(amount, '0');
    await user.click(button);
    expect(await screen.findByText('= 0 EUR')).toBeTruthy();
  });

  it('disables the button when the amount is empty', async () => {
    const { user, amount, button } = setup();
    await user.clear(amount);
    expect(button).toHaveProperty('disabled', true);
  });

  it('hides the result once the currencies change', async () => {
    const { user, button } = setup();
    await user.click(button);
    await screen.findByText('= 2 EUR');
    await pickCurrency(user, 1, 'GBP');
    expect(screen.queryByText(/^= /)).toBeNull();
  });

  it('shows an error without leaking the service message', async () => {
    const { get, user, button } = setup();
    get.mockResolvedValue({ data: { Information: 'limit reached for key SECRET' } });
    await user.click(button);
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toMatch('request limit');
    expect(alert.textContent).not.toMatch('SECRET');
  });

  it('swaps the currencies from the keyboard', async () => {
    const { get, user, button } = setup();
    screen.getByRole('button', { name: 'Swap currencies' }).focus();
    await user.keyboard('{Enter}');
    await user.click(button);
    await screen.findByText('= 2 USD');
    expect(get.mock.calls[0]?.[0]).toMatch('from_currency=EUR&to_currency=USD');
  });
});
