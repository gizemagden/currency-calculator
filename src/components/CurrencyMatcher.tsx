import { useId } from 'react';
import CurrencyDropdown from "./CurrencyDropdown";
import Arrows from "../assets/arrows.svg";

import { useSettingsContext } from '../context';
import { updateSettings } from '../context/ActionCreators';

const CurrencyMatcher = () => {
  const { dispatch, state } = useSettingsContext();
  const { settings: { baseCurrency, targetCurrency } } = state;
  const fromId = useId();
  const toId = useId();
  const swapCurrencySelections = () => {
    dispatch(updateSettings({ targetCurrency: baseCurrency, baseCurrency: targetCurrency }));
  }

  return (
    <div className="convert-matcher">
      <div className="convert-matcher-source-from">
        <label className="fieldLabel" htmlFor={fromId}>From</label>
        <CurrencyDropdown
          inputId={fromId}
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
        <label className="fieldLabel" htmlFor={toId}>To</label>
        <CurrencyDropdown
          inputId={toId}
          value={targetCurrency}
          onChange={(code) => { dispatch(updateSettings({ targetCurrency: code })); }}
        />
      </div>
    </div>
  );
}
export default CurrencyMatcher;
