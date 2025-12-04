import type { ItemSelect } from '../db/types';
import { getCurrentMonthSlug } from './get-months';

export enum SearchParamsKey {
  new = 'new',
  id = 'id',
  details = 'details',
}

export const routes = {
  createItem: (type: ItemSelect['type']) =>
    `?${SearchParamsKey.new}=${type ?? 'income'}`,
  updateItem: (id: number) => `?${SearchParamsKey.id}=${id}`,
  month: (month: string) => `/${month}`,
  currentMonth: () => `/${getCurrentMonthSlug()}`,
  sign: () => `/sign`,
  user: () => `/user`,
};
