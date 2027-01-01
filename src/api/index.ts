import axios from 'axios';
import type { CurrencyPair, DailyRate } from '../types';
import Config from './config.json';

const { apiKey }= Config;
const baseURL = 'https://www.alphavantage.co/query?function=';

type ExchangeRateData = { '5. Exchange Rate': string };
type DailyData = Record<string, Record<'1. open' | '2. high' | '3. low' | '4. close', string>>;

// Alpha Vantage reports problems with HTTP 200 and a message instead of data.
// Its messages can contain the API key, so they are never shown to the user.
const request = async <T,>(url: string, dataKey: string): Promise<T> => {
  const res = await axios.get(url).catch(() => {
    throw new Error('Could not reach the exchange rate service. Check your connection and try again.');
  });
  const data = res.data?.[dataKey];
  if (data) return data;
  if (res.data?.['Error Message']) {
    throw new Error('No rates are available for this currency pair.');
  }
  throw new Error('The exchange rate service declined the request. The request limit may have been reached, so try again later.');
}

// Anything but a positive number means the response is not what we expect.
const toRate = (value: string | undefined) => {
  const rate = Number(value);
  if (Number.isFinite(rate) && rate > 0) return rate;
  throw new Error('The exchange rate service sent an unreadable response. Try again later.');
}

export const getExchangeRate = async ({ from, to }: CurrencyPair): Promise<number> => {
  const url = `${baseURL}CURRENCY_EXCHANGE_RATE&from_currency=${from}&to_currency=${to}&apikey=${apiKey}`;
  const data = await request<ExchangeRateData>(url, 'Realtime Currency Exchange Rate');
  return toRate(data['5. Exchange Rate']);
}

/** All available daily rates, oldest first. */
export const getDailyRates = async ({ from, to }: CurrencyPair): Promise<DailyRate[]> => {
  const url = `${baseURL}FX_DAILY&from_symbol=${from}&to_symbol=${to}&apikey=${apiKey}`;
  const data = await request<DailyData>(url, 'Time Series FX (Daily)');
  return Object.entries(data)
    .map(([date, values]) => ({
      date,
      open: toRate(values['1. open']),
      high: toRate(values['2. high']),
      low: toRate(values['3. low']),
      close: toRate(values['4. close']),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
