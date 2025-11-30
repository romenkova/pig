'use client';

import { useTransition } from 'react';
import { toast } from '@/ui/primitives';
import { DeleteButton } from './ui/delete-button';
import { deleteItemAction } from './actions/delete';

interface Props {
  close: () => void;
  id: number;
}

export const DeleteView: React.FC<Props> = ({ close, id }) => {
  const [isPending, startTransition] = useTransition();

  async function handleDelete() {
    const res = await deleteItemAction(id);
    if (res?.data.status === 'ok') {
      toast.success('Record deleted');
      close();
    } else {
      toast.error('Failed to delete record');
    }
  }

  return (
    <DeleteButton
      isLoading={isPending}
      onClick={() => startTransition(handleDelete)}
    />
  );
};
