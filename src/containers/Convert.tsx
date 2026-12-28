import { useState, useMemo } from 'react';

import { useSettingsContext } from '../context';
import { updateSettings } from '../context/ActionCreators';

import Button from '../components/Button';
import CurrencyMatcher from '../components/CurrencyMatcher';

import { getExchangeRate } from "../api";

const Convert = () => {
  // @ts-ignore
  const { state, dispatch } = useSettingsContext();
  const { settings: { baseCurrency, targetCurrency, amount } } = state;
  // The result is stored with the inputs it was computed for, so it is hidden as soon as they change.
  const [conversion, setConversion] = useState<{ value: number, baseCurrency: string, targetCurrency: string, amount: string } | null>(null);
  const result = conversion
    && conversion.baseCurrency === baseCurrency
    && conversion.targetCurrency === targetCurrency
    && conversion.amount === amount
    ? conversion.value
    : null;
  const isConvertButtonDisabed = useMemo(() => {
    return !baseCurrency || !targetCurrency;
  }, [baseCurrency, targetCurrency]);

  const handleAmountChange = (val: string) => {
    dispatch(updateSettings({ amount: val }));
  }
  const convert = async () => {
    const test = await getExchangeRate({ from: baseCurrency, to: targetCurrency });
    const res = test * parseInt(amount);
    setConversion({ value: res, baseCurrency, targetCurrency, amount });
  }
  return (
    <div className="convertWrapper">
      <div className="convert">
        <div className="convert-amount">
          <h5>Amount</h5>
          <input value={amount} type="number" onChange={(e) => { handleAmountChange(e.target.value) }} />
        </div>
        <CurrencyMatcher />
      </div>
      <div className='convert-footer'>
        <Button
          extraClasses="convertMe"
          disabled={isConvertButtonDisabed}
          onClick={convert}
        >
          Convert
        </Button>
        {result && (
          <div className='convert-results'>
            <span>{`${amount} ${baseCurrency}`}</span>
            <b>
              <span>{` = ${result} ${targetCurrency}`}</span>
            </b>
          </div>
        )}
      </div>
    </div>
  );
}

export default Convert;
