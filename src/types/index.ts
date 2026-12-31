export type CurrencyPair = {
  from: string,
  to: string,
}

export type DailyRate = {
  date: string,
  open: number,
  high: number,
  low: number,
  close: number,
}

export type Timeframe = 7 | 14 | 30;

export type ChartKind = 'Bar' | 'Area';
