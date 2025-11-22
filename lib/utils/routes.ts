export enum SearchParamsKey {
  new = 'new',
  id = 'id',
}

export const routes = {
  createItem: () => `?${SearchParamsKey.new}=true`,
  updateItem: (id: number) => `?${SearchParamsKey.id}=${id}`,
};
