import {
  BarChart as Chart,
  Bar,
  Legend,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import type { ChartDataProps } from '../../types/components';
import { axisNote, gridColor, rateDomain, seriesColors, tooltipItemStyle } from './theme';

const BarChart = ({
  data
}: ChartDataProps) => (
  <div className="rateChart" id="rateChart">
    <ResponsiveContainer width="100%" height={300}>
      <Chart width={2000} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="date" />
        <YAxis domain={rateDomain} width="auto" />
        <Tooltip itemSorter={() => 0} itemStyle={tooltipItemStyle} />
        <Legend itemSorter={null} />
        <Bar dataKey="open" name="Open" fill={seriesColors.open} radius={[4, 4, 0, 0]} />
        <Bar dataKey="high" name="High" fill={seriesColors.high} radius={[4, 4, 0, 0]} />
        <Bar dataKey="low" name="Low" fill={seriesColors.low} radius={[4, 4, 0, 0]} />
        <Bar dataKey="close" name="Close" fill={seriesColors.close} radius={[4, 4, 0, 0]} />
      </Chart>
    </ResponsiveContainer>
    <p className="rateChart-note">{axisNote}</p>
  </div>
)

export default BarChart;
