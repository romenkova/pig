'use client';

import { CreateItemForm } from './form-create';
import { Drawer } from '@/ui';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export const CreateItemView = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const isCreating = !!searchParams.get('new');

  const close = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('new');
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <Drawer isOpen={isCreating} onOpenChange={close}>
      <div className="text-xl font-bold mb-4">Add item</div>
      <CreateItemForm close={close} />
    </Drawer>
  );
};
