import { ItemSelect } from '@/lib/db/types';
import React from 'react';

interface IProps {
  category: ItemSelect['category'];
}

export const Category: React.FC<IProps> = ({ category }) => {
  if (category === 'other') return null;

  return (
    <span className="text-xs text-nowrap py-0.5 px-2 rounded-lg bg-primary-100 text-primary-600">
      {category}
    </span>
  );
};
