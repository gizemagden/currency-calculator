import CurrencyDropdown from "./CurrencyDropdown";
import Arrows from "../assets/arrows.svg";

import { useSettingsContext } from '../context';
import { updateSettings } from '../context/ActionCreators';

const CurrencyMatcher = () => {
  const { dispatch, state } = useSettingsContext();
  const { settings: { baseCurrency, targetCurrency } } = state;
  const swapCurrencySelections = () => {
    dispatch(updateSettings({ targetCurrency: baseCurrency, baseCurrency: targetCurrency }));
  }

  return (
    <div className="convert-matcher">
      <div className="convert-matcher-source-from">
        <h5>From</h5>
        <CurrencyDropdown
          value={baseCurrency}
          onChange={(code) => { dispatch(updateSettings({ baseCurrency: code })); }}
        />
      </div>
      <div className="convert-matcher-arrows">
        <button type="button" aria-label="Swap currencies" onClick={swapCurrencySelections}>
          <Arrows aria-hidden="true" />
        </button>
      </div>
      <div className="convert-matcher-to">
        <h5>To</h5>
        <CurrencyDropdown
          value={targetCurrency}
          onChange={(code) => { dispatch(updateSettings({ targetCurrency: code })); }}
        />
      </div>
    </div>
  );
}
export default CurrencyMatcher;
