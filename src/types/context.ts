import type { Dispatch } from 'react';

export type Settings = {
  /** The raw input value, so that partial input such as "" or "1." survives. */
  amount: string,
  baseCurrency: string,
  targetCurrency: string,
}

export type SettingsState = {
  settings: Settings,
}

export type Action = {
  type: 'update-settings',
  props: Partial<Settings>,
}

export type SettingsContextValue = {
  state: SettingsState,
  dispatch: Dispatch<Action>,
}
