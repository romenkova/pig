import { getItems } from '@/lib/db/item/get-many';

interface IFilters {
  month?: string;
}

export const getItemsQuery = async ({ month }: IFilters) => {
  const items = await getItems({ month });
  return items;
};
