import { getCurrentMonthSlug } from './get-months';

export enum SearchParamsKey {
  new = 'new',
  id = 'id',
}

export const routes = {
  createItem: () => `?${SearchParamsKey.new}=true`,
  updateItem: (id: number) => `?${SearchParamsKey.id}=${id}`,
  month: (month: string) => `/${month}`,
  currentMonth: () => `/${getCurrentMonthSlug()}`,
  sign: () => `/sign`,
  user: () => `/user`,
};
