'use server';

import { getItemQuery } from './server/queries/get';
import { UpdateItemView } from './views/update';

interface IProps {
  id?: string;
}

export const EditItem: React.FC<IProps> = async ({ id }) => {
  const item = await getItemQuery(id);

  return <UpdateItemView item={item} />;
};
