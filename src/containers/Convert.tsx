import { useSettingsContext } from '../context';
import { updateSettings } from '../context/ActionCreators';

import Button from '../components/Button';
import CurrencyMatcher from '../components/CurrencyMatcher';
import { useConversion } from '../hooks/useConversion';

const Convert = () => {
  const { state, dispatch } = useSettingsContext();
  const { settings: { baseCurrency, targetCurrency, amount } } = state;
  const { result, error, isLoading, convert } = useConversion({
    from: baseCurrency,
    to: targetCurrency,
    amount,
  });
  const isConvertButtonDisabled = !baseCurrency || !targetCurrency || amount === '' || isLoading;

  return (
    <div className="convertWrapper">
      <div className="convert">
        <div className="convert-amount">
          <h5>Amount</h5>
          <input value={amount} type="number" onChange={(e) => { dispatch(updateSettings({ amount: e.target.value })); }} />
        </div>
        <CurrencyMatcher />
      </div>
      <div className='convert-footer'>
        <Button
          extraClasses="convertMe"
          disabled={isConvertButtonDisabled}
          onClick={convert}
        >
          Convert
        </Button>
        {result !== null && (
          <div className='convert-results'>
            <span>{`${amount} ${baseCurrency}`}</span>
            <b>
              <span>{` = ${result} ${targetCurrency}`}</span>
            </b>
          </div>
        )}
        {error && <div className="errorMessage" role="alert">{error}</div>}
      </div>
    </div>
  );
}

export default Convert;
