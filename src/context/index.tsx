import { createContext, use, useReducer, type FC, type PropsWithChildren } from "react";
import { SettingsReducer } from "./reducer";
// import { getURLParameter } from "../utils"; We could init config via URL parameters...
import type { SettingsContextValue, SettingsState } from '../types/context';

const initialState: SettingsState = {
  settings: {
    amount: '1',
    baseCurrency: 'USD',
    targetCurrency: 'EUR'
  }
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export const useSettingsContext = () => {
  const context = use(SettingsContext);
  if (!context) throw new Error('useSettingsContext must be used inside SettingsContextProvider');
  return context;
};

export const SettingsContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(SettingsReducer, initialState);

  return (
    <SettingsContext value={{ state, dispatch }}>
      {children}
    </SettingsContext>
  );
};
