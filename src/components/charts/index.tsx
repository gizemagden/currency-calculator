import type { ComponentType } from 'react';
import AreaChart from "./AreaChart"; // It does not show the results in a differentiated way.
import BarChart from "./BarChart";
import type { ChartDataProps, ChartProps } from '../../types/components';
import type { ChartKind } from '../../types';

const chartMapping: Record<ChartKind, ComponentType<ChartDataProps>> = {
  Area: AreaChart,
  Bar: BarChart,
};

const Chart = ({ type, data }: ChartProps) => {
  const Wizard = chartMapping[type];
  return (
    <Wizard data={data} />
  );
}

export default Chart;
