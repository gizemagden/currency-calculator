import {
  AreaChart as Chart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import type { ChartDataProps } from '../../types/components';
import { axisNote, gridColor, rateDomain, seriesColors, tooltipItemStyle } from './theme';

const AreaChart = ({
  data
}: ChartDataProps) => (
  <div className="rateChart" id="rateChart">
    <ResponsiveContainer width="100%" height={300}>
      <Chart width={730} height={250} data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          {Object.entries(seriesColors).map(([key, color]) => (
            <linearGradient key={key} id={`fill-${key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.25} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <XAxis dataKey="date" />
        <YAxis domain={rateDomain} width="auto" />
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <Tooltip itemSorter={() => 0} itemStyle={tooltipItemStyle} />
        <Legend itemSorter={null} />
        <Area type="monotone" dataKey="open" name="Open" stroke={seriesColors.open} strokeWidth={2} fill="url(#fill-open)" />
        <Area type="monotone" dataKey="high" name="High" stroke={seriesColors.high} strokeWidth={2} fill="url(#fill-high)" />
        <Area type="monotone" dataKey="low" name="Low" stroke={seriesColors.low} strokeWidth={2} fill="url(#fill-low)" />
        <Area type="monotone" dataKey="close" name="Close" stroke={seriesColors.close} strokeWidth={2} fill="url(#fill-close)" />
      </Chart>
    </ResponsiveContainer>
    <p className="rateChart-note">{axisNote}</p>
  </div>
)

export default AreaChart;
