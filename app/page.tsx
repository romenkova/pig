import { getPosts } from '@/lib/db/posts/get-posts';

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="py-4 space-y-2">
      {posts.map(({ id, title }) => (
        <div key={id}>{title}</div>
      ))}
    </main>
  );
}
