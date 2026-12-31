import { useState } from 'react';
import { toPng } from 'html-to-image';

import { useSettingsContext } from '../context';

import Button from "../components/Button";
import ChartData from '../components/charts';
import CurrencyMatcher from '../components/CurrencyMatcher';
import Popover from "../components/Popover";

import DownloadIcon from '../assets/download.svg';
import ArrowIcon from '../assets/arrow.svg';
import { useDailyRates } from '../hooks/useDailyRates';
import { filterByDays } from '../utils';
import type { ChartKind, Timeframe } from '../types';
import type {
  TimeframeButtonProps,
  TimeframePopoverProps,
  ChartTypeButtonProps,
  ChartTypePopoverProps,
} from '../types/components';
import "../styles/chart.scss";

const timeframeLabels: Record<Timeframe, string> = {
  30: 'Last 30 Days',
  14: 'Last 2 Weeks',
  7: 'Last Week'
};
const timeframes: Timeframe[] = [30, 14, 7];
const chartKinds: ChartKind[] = ['Bar', 'Area'];

const TimeframeButtonRenderer = ({ timeframe, onClick, ref }: TimeframeButtonProps) => (
  <Button extraClasses="timeframe" ref={ref} onClick={onClick}>
    <ArrowIcon />
    {timeframeLabels[timeframe]}
  </Button>
);

const TimeframePopover = ({ handleChange }: TimeframePopoverProps) => (
  <ul className="popoverSelection-list">
    {timeframes.map((days) => (
      <li key={days} onClick={() => handleChange(days)}>{timeframeLabels[days]}</li>
    ))}
  </ul>
);

const ChartTypeButtonRenderer = ({ chartType, onClick, ref }: ChartTypeButtonProps) => (
  <Button extraClasses="chartType" ref={ref} onClick={onClick}>
    <ArrowIcon />
    {`${chartType} Chart`}
  </Button>
);

const ChartTypePopover = ({ handleChange }: ChartTypePopoverProps) => (
  <ul className="popoverSelection-list">
    {chartKinds.map((kind) => (
      <li key={kind} onClick={() => handleChange(kind)}>{`${kind} Chart`}</li>
    ))}
  </ul>
);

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

const Chart = () => {
  const [chartType, setChartType] = useState<ChartKind>('Bar');
  const [timeframe, setTimeframe] = useState<Timeframe>(30);
  const { state } = useSettingsContext();
  const { settings: { baseCurrency, targetCurrency } } = state;
  const { rates, error, isLoading, load } = useDailyRates({ from: baseCurrency, to: targetCurrency });
  const isViewRateButtonDisabled = !baseCurrency || !targetCurrency || isLoading;
  const hasRecentRates = rates !== null && filterByDays(rates, 30).length > 0;

  const viewRates = async () => {
    if (await load()) setTimeframe(30);
  }

  return (
    <div className='chartTab'>
      <div className='chartTab-line'>
        <CurrencyMatcher />
        <Button
          extraClasses="chartButton"
          onClick={viewRates}
          disabled={isViewRateButtonDisabled}
        >
          View Rates
        </Button>
      </div>
      {error && <div className="errorMessage" role="alert">{error}</div>}
      {hasRecentRates && (
        <>
          <div className="modal-actions">
            <Button extraClasses="button download" onClick={download}><DownloadIcon />Download</Button>
            <div className='side'>
              <div className='side-elem'>
                <Popover
                  ButtonRenderer={TimeframeButtonRenderer}
                  ButtonContentProps={{ timeframe }}
                  PopoverContentRenderer={TimeframePopover}
                  PopoverContentProps={{
                    handleChange: setTimeframe,
                  }}
                />
              </div>
              <div className='side-elem'>
                <Popover
                  ButtonRenderer={ChartTypeButtonRenderer}
                  ButtonContentProps={{ chartType }}
                  PopoverContentRenderer={ChartTypePopover}
                  PopoverContentProps={{
                    handleChange: setChartType,
                  }}
                />
              </div>
            </div>
          </div>
          <ChartData type={chartType} data={filterByDays(rates, timeframe)} />
        </>
      )}
    </div>
  );
}

export default Chart;
