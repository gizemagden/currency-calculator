import * as ACTION_TYPES from './ActionTypes';
import type { Action, SettingsState } from '../types/context';

export const SettingsReducer = (state: SettingsState, action: Action): SettingsState => {
  switch (action.type) {
    case ACTION_TYPES.UPDATE_SETTINGS:
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.props
        }
      };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};
