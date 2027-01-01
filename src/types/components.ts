import type { ButtonHTMLAttributes, PropsWithChildren, Ref } from 'react';
import type { ChartKind, CurrencyPair, DailyRate, Timeframe } from '.';

export type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    extraClasses: string,
    ref?: Ref<HTMLButtonElement>,
  }
>;

export type DropdownProps = {
  inputId: string,
  value: string,
  onChange: (code: string) => void,
}

export type ChartDataProps = {
  data: DailyRate[],
}

export type ChartProps = ChartDataProps & {
  type: ChartKind,
}

export type SegmentedControlProps<T extends string | number> = {
  label: string,
  options: { value: T, label: string }[],
  value: T,
  onChange: (value: T) => void,
}

export type RateHistoryProps = {
  pair: CurrencyPair,
  rates: DailyRate[] | null,
  timeframe: Timeframe,
  onTimeframeChange: (value: Timeframe) => void,
}
