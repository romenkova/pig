'use client';

import { useState } from 'react';
import { AddItemForm } from './add-item-form';
import { Button, Drawer } from '@/components/ui';

export const AddItem = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)} className="w-full my-4">
        Add new record
      </Button>
      <Drawer isOpen={isOpen} onOpenChange={setIsOpen}>
        <div className="text-xl font-bold mb-4">Add item</div>
        <AddItemForm close={close} />
      </Drawer>
    </>
  );
};
