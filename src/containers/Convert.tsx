import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettingsContext } from '../context';
import { updateSettings } from '../context/ActionCreators';

import Button from '../components/Button';
import CurrencyMatcher from '../components/CurrencyMatcher';
import PopularPairs from '../components/PopularPairs';
import { useConversion } from '../hooks/useConversion';
import { useDailyRates } from '../hooks/useDailyRates';
import type { CurrencyPair, Timeframe } from '../types';
import { formatAmount } from '../utils/format';
import { wait } from '../utils/wait';
import Chart from './Chart';

const REQUEST_GAP_MS = 1100;

/** The home page, or the page of one pair when `pair` comes from the address. */
const Convert = ({ pair }: { pair?: CurrencyPair }) => {
  const navigate = useNavigate();
  const { state, dispatch } = useSettingsContext();
  const { settings: { baseCurrency, targetCurrency, amount } } = state;
  const { result, error, convert } = useConversion({
    from: baseCurrency,
    to: targetCurrency,
    amount,
  });
  const history = useDailyRates({ from: baseCurrency, to: targetCurrency });
  const [timeframe, setTimeframe] = useState<Timeframe>(30);
  const [isConverting, setIsConverting] = useState(false);
  const isAmountInvalid = amount !== '' && !(Number.isFinite(Number(amount)) && Number(amount) >= 0);
  const isConvertButtonDisabled = !baseCurrency || !targetCurrency || amount === '' || isAmountInvalid || isConverting;
  // Both requests often fail for the same reason, so each message is shown once.
  const amountError = isAmountInvalid ? 'Enter an amount of zero or more.' : null;
  const errors = [...new Set([amountError, error, history.error].filter((message) => message !== null))];

  const amountId = useId();
  const isMountedRef = useRef(false);
  const hasAutoLoadedRef = useRef(false);

  const convertAndLoadHistory = async () => {
    setIsConverting(true);
    await convert();
    // The API blocks requests sent too close together.
    await wait(REQUEST_GAP_MS);
    // Leaving the page during the pause saves the second request.
    if (!isMountedRef.current) return;
    if (await history.load()) setTimeframe(30);
    setIsConverting(false);
  }

  useEffect(() => {
    isMountedRef.current = true;
    return () => { isMountedRef.current = false; };
  }, []);

  const from = pair?.from;
  const to = pair?.to;

  // Fill the dropdowns from the address.
  useEffect(() => {
    if (from && to) dispatch(updateSettings({ baseCurrency: from, targetCurrency: to }));
  }, [from, to, dispatch]);

  // Then load that pair once. The ref stops a repeat, which would cost requests.
  const isPairReady = from === baseCurrency && to === targetCurrency;
  useEffect(() => {
    if (!isPairReady || hasAutoLoadedRef.current) return;
    hasAutoLoadedRef.current = true;
    void convertAndLoadHistory();
  });

  const handleConvert = () => {
    if (from === baseCurrency && to === targetCurrency) void convertAndLoadHistory();
    else navigate(`/pair/${baseCurrency}/${targetCurrency}`);
  }

  return (
    <>
      <div className="convertWrapper">
        <div className="convert">
          <div className="convert-amount">
            <label className="fieldLabel" htmlFor={amountId}>Amount</label>
            <input id={amountId} value={amount} type="number" min="0" onChange={(e) => { dispatch(updateSettings({ amount: e.target.value })); }} />
          </div>
          <CurrencyMatcher />
        </div>
        <div className='convert-footer'>
          <Button
            extraClasses="convertMe"
            disabled={isConvertButtonDisabled}
            onClick={handleConvert}
          >
            Convert
          </Button>
          {/* Always rendered: screen readers only announce changes to a region that already exists. */}
          <div className="convert-status" role="status">
            {result !== null && !isAmountInvalid && (
              <div className='convert-results'>
                <span>{`${amount} ${baseCurrency}`}</span>
                <b>
                  <span>{` = ${formatAmount(result, targetCurrency)} ${targetCurrency}`}</span>
                </b>
              </div>
            )}
          </div>
          {errors.length > 0 && (
            <div>
              {errors.map((message) => <div key={message} className="errorMessage" role="alert">{message}</div>)}
            </div>
          )}
        </div>
      </div>
      {pair
        ? <Chart pair={pair} rates={history.rates} timeframe={timeframe} onTimeframeChange={setTimeframe} />
        : <PopularPairs />}
    </>
  );
}

export default Convert;
