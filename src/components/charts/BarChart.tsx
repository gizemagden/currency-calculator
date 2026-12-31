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

const BarChart = ({
  data
}: ChartDataProps) => (
  <div className="rateChart" id="rateChart">
    <ResponsiveContainer width="100%" height={300}>
      <Chart width={2000} height={250} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis tickCount={10}/>
        <Tooltip itemSorter={() => 0} />
        <Legend itemSorter={null} />
        <Bar dataKey="open" name="Open" fill="#5603AD" />
        <Bar dataKey="high" name="High" fill="#12b5a6" />
        <Bar dataKey="low" name="Low" fill="#f02011" />
        <Bar dataKey="close" name="Close" fill="#e5fc12" />
      </Chart>
    </ResponsiveContainer>
  </div>
)

export default BarChart;
