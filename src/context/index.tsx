import { createContext, use, useReducer, type FC, type PropsWithChildren } from "react";
import { SettingsReducer } from "./reducer";
// import { getURLParameter } from "../utils"; We could init config via URL parameters...
import type { configType } from '../types/context';

const initialConfig: configType = {
  settings: {
    amount: 1,
    baseCurrency: 'USD',
    targetCurrency: 'EUR'
  }
};

const SettingsContext = createContext<configType>(initialConfig);
export const useSettingsContext = () => use(SettingsContext);
export const SettingsContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(SettingsReducer, initialConfig);

  return (
    // @ts-ignore
    <SettingsContext value={{ state, dispatch }}>
      {children}
    </SettingsContext>
  );
};
