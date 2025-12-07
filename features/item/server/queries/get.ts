'use server';

import { getItem } from '@/lib/db/item/get-one';

export const getItemQuery = async (id?: string) => {
  if (!id) return null;

  const idNum = +id;

  const { data } = await getItem(idNum);
  return data;
};
