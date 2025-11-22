import { routes } from '@/lib/utils';
import { Button } from '@/ui';
import Link from 'next/link';
import React from 'react';

export const CreateButton: React.FC = () => {
  return (
    <Link href={routes.createItem()}>
      <Button className="w-full my-4">Add new record</Button>
    </Link>
  );
};
