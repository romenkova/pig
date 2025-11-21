import { createPost } from '@/lib/db/posts/create-post';
import { revalidatePath } from 'next/cache';
import { Button } from './ui/button';

export function AddButton() {
  const handleClick = async () => {
    'use server';
    await createPost();
    revalidatePath('/');
  };

  return (
    <Button className="w-full" onClick={handleClick}>
      Add new record
    </Button>
  );
}
