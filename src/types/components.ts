import type { ButtonHTMLAttributes, PropsWithChildren, Ref } from 'react';
import type { ChartKind, DailyRate, Timeframe } from '.';

export type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    extraClasses: string,
    ref?: Ref<HTMLButtonElement>,
  }
>;

export type DropdownProps = {
  value: string,
  onChange: (code: string) => void,
}

export type ChartDataProps = {
  data: DailyRate[],
}

export type ChartProps = ChartDataProps & {
  type: ChartKind,
}

type PopoverButtonProps = {
  onClick: () => void,
  ref?: Ref<HTMLButtonElement>,
}

export type TimeframeButtonProps = PopoverButtonProps & { timeframe: Timeframe };

export type ChartTypeButtonProps = PopoverButtonProps & { chartType: ChartKind };

export type TimeframePopoverProps = { handleChange: (value: Timeframe) => void };

export type ChartTypePopoverProps = { handleChange: (value: ChartKind) => void };
