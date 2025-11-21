import { Counter } from '@/components/counter';
import { CreatePostButton } from '@/components/create';
import { Signup } from '@/components/signup';
import { getPosts } from '@/lib/db/posts/get-posts';

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="py-4 space-y-2">
      <Counter />
      <Signup />
      <CreatePostButton />
      {posts.map(({ id, title }) => (
        <div key={id}>{title}</div>
      ))}
    </main>
  );
}
