import { useState } from 'react';
import { toPng } from 'html-to-image';

import Button from "../components/Button";
import ChartData from '../components/charts';
import SegmentedControl from "../components/SegmentedControl";
import RatesTable from '../components/RatesTable';

import DownloadIcon from '../assets/download.svg';
import { filterByDays } from '../utils';
import type { ChartKind, Timeframe } from '../types';
import type { RateHistoryProps } from '../types/components';
import "../styles/chart.scss";

const timeframeOptions: { value: Timeframe, label: string }[] = [
  { value: 7, label: '7 days' },
  { value: 14, label: '14 days' },
  { value: 30, label: '30 days' },
];
const chartOptions: { value: ChartKind, label: string }[] = [
  { value: 'Area', label: 'Area' },
  { value: 'Bar', label: 'Bar' },
];

const download = () => {
  const node = document.getElementById('rateChart');
  if (node) {
    toPng(node)
      .then((dataUrl: string) => {
        const link = document.createElement('a');
        link.download = 'statistics.png';
        link.href = dataUrl;
        link.click();
      });
  }
}

const Chart = ({ pair, rates, timeframe, onTimeframeChange }: RateHistoryProps) => {
  const [chartType, setChartType] = useState<ChartKind>('Bar');
  if (rates === null || filterByDays(rates, 30).length === 0) return null;

  const visibleRates = filterByDays(rates, timeframe);

  return (
    <section className="history" aria-label="Rate history">
      <div className="chart-actions">
        <Button extraClasses="button download" onClick={download}><DownloadIcon />Download</Button>
        <div className='side'>
          <SegmentedControl label="Time range" options={timeframeOptions} value={timeframe} onChange={onTimeframeChange} />
          <SegmentedControl label="Chart type" options={chartOptions} value={chartType} onChange={setChartType} />
        </div>
      </div>
      <ChartData type={chartType} data={visibleRates} />
      <RatesTable from={pair.from} to={pair.to} rates={visibleRates} />
    </section>
  );
}

export default Chart;
