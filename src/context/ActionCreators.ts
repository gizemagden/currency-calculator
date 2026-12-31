import * as ACTION_TYPES from './ActionTypes';
import type { Action, Settings } from '../types/context';

export function updateSettings(props: Partial<Settings>): Action {
  return { type: ACTION_TYPES.UPDATE_SETTINGS, props }
}
