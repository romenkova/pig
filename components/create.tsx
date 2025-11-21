import { Button } from '@/components/ui/button';
import { createPost } from '@/lib/db/posts/create-post';
import { revalidatePath } from 'next/cache';

export function CreatePostButton() {
  const handleClick = async () => {
    'use server';
    await createPost();
    revalidatePath('/');
  };

  return <Button onClick={handleClick}>Create Post</Button>;
}
