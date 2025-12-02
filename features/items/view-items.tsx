'use client';

import React from 'react';
import { ItemSelect } from '@/lib/db/types';
import { Button, Card, Container } from '@/ui/primitives';
import { Item } from '@/ui/domain';
import { Plus } from 'lucide-react';
import { capitalize, routes } from '@/lib/utils';
import { EmptyState } from './ui/empty-state';

interface IProps {
  items: ItemSelect[];
  type?: ItemSelect['type'];
  title?: string;
  description?: string;
}

export const ItemsView: React.FC<IProps> = ({
  items,
  type = 'income',
  title = 'Records',
  description = '',
}) => {
  return (
    <Card
      titleSize="sm"
      size="none"
      className="pb-0"
      title={`${capitalize(title)}`}
    >
      {description && (
        <Container className="text-primary-500">
          <p>{description}</p>
        </Container>
      )}

      <div>
        {items.map(({ id, ...item }) => (
          <Item key={id} id={id} {...item} />
        ))}
      </div>
      {items?.length === 0 && <EmptyState />}
      <Button
        className="border-0 rounded-t-none py-3"
        variant="white"
        Icon={Plus}
        href={routes.createItem(type)}
      />
    </Card>
  );
};
