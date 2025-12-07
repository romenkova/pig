'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { Button, Card } from '@/ui/primitives';
import { Item } from '@/ui/domain';
import { Plus } from 'lucide-react';
import { capitalize, routes } from '@/lib/utils';
import { SubsFilter } from './ui/subs-filter';
import { EmptyState } from './ui/empty-state';

interface IProps {
  items: ItemSelect[];
  type?: ItemSelect['type'];
  title?: string;
}

export const ItemsList: React.FC<IProps> = ({
  items,
  type = 'income',
  title = 'Records',
}) => {
  return (
    <Card
      titleSize="sm"
      size="none"
      className="pb-0 max-w-xl"
      title={`${capitalize(title)}`}
      Buttons={type === 'subscription' && <SubsFilter />}
    >
      {items.map(({ id, ...item }) => (
        <Item key={id} id={id} {...item} />
      ))}
      {items?.length === 0 && <EmptyState />}
      <Button
        className="border-0 rounded-t-none py-3"
        variant="white"
        Icon={Plus}
        href={routes.createItem(type)}
        scroll={false}
      />
    </Card>
  );
};
