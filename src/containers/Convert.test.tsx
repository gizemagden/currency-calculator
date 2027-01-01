import { screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { pickCurrency, apiResponses, renderApp } from '../test/helpers';

const setup = () => {
  const get = vi.spyOn(axios, 'get').mockImplementation(apiResponses());
  const user = renderApp();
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
    expect(await screen.findByText('= 3.00 EUR')).toBeTruthy();
  });

  it('shows a zero result for a zero amount', async () => {
    const { user, amount, button } = setup();
    await user.clear(amount);
    await user.type(amount, '0');
    await user.click(button);
    expect(await screen.findByText('= 0.00 EUR')).toBeTruthy();
  });

  it('disables the button when the amount is empty', async () => {
    const { user, amount, button } = setup();
    await user.clear(amount);
    expect(button).toHaveProperty('disabled', true);
  });

  it('hides the result once the currencies change', async () => {
    const { user, button } = setup();
    await user.click(button);
    await screen.findByText('= 2.00 EUR');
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
    await screen.findByText('= 2.00 USD');
    expect(get.mock.calls[0]?.[0]).toMatch('from_currency=EUR&to_currency=USD');
  });

  it('shows the result rounded for the currency', async () => {
    const { get, user, amount, button } = setup();
    get.mockImplementation(apiResponses('1.1'));
    await user.clear(amount);
    await user.type(amount, '3');
    await user.click(button);
    expect(await screen.findByText('= 3.30 EUR')).toBeTruthy();
  });

  it('refuses a negative amount and says why', async () => {
    const { user, amount, button } = setup();
    await user.clear(amount);
    await user.type(amount, '-5');
    expect(button).toHaveProperty('disabled', true);
    expect(screen.getByRole('alert').textContent).toMatch('zero or more');
    expect(amount.getAttribute('min')).toBe('0');
  });

  it('shows no result for a negative amount carried to a pair page', async () => {
    const { get, user, amount } = setup();
    await user.clear(amount);
    await user.type(amount, '-5');
    await user.click(screen.getByRole('link', { name: /USD → EUR/ }));
    // The history still loads for the pair; only the result is withheld.
    await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
    expect(screen.queryByText(/^= /)).toBeNull();
  });

  it('names the amount field and both currency dropdowns', () => {
    setup();
    expect(screen.getByRole('spinbutton', { name: 'Amount' })).toBeTruthy();
    expect(screen.getByRole('combobox', { name: 'From' })).toBeTruthy();
    expect(screen.getByRole('combobox', { name: 'To' })).toBeTruthy();
  });

  it('announces the result in a live region that exists beforehand', async () => {
    const { user, button } = setup();
    const status = screen.getAllByRole('status').find((node) => node.classList.contains('convert-status'));
    expect(status?.textContent).toBe('');
    await user.click(button);
    await screen.findByText('= 2.00 EUR');
    // The home page is replaced by the pair page, so look the region up again.
    const current = document.querySelector('.convert-status');
    expect(current?.getAttribute('role')).toBe('status');
    expect(current?.textContent).toBe('1 USD = 2.00 EUR');
  });
});
