'use server';

import { UpdateItemView } from './view-update';
import { getItemQuery } from './queries/get';

interface IProps {
  id?: string;
}

export const EditItem: React.FC<IProps> = async ({ id }) => {
  const item = await getItemQuery(id);

  return <UpdateItemView item={item} />;
};
