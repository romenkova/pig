import { AddButton } from '@/components/create';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { Select } from '@/components/ui/select';
import { getPosts } from '@/lib/db/posts/get-posts';

export default async function Home() {
  const posts = await getPosts();

  return (
    <Container size="sm">
      <main className="py-4 w-full">
        <div className="w-full space-y-6">
          <div className="flex justify-between">
            <div className="w-[200px]">
              <Select label="Month" value="November 2025">
                <option>November 2025</option>
              </Select>
            </div>
          </div>
          <Card title="November, 2025">
            <div>Summary</div>
          </Card>
          <AddButton />
          <div className="space-y-4">
            {posts.map(({ id, title }) => (
              <Card key={id}>
                <div className="flex space-x-4 items-center cursor-pointer">
                  <div className="flex justify-between w-full items-center">
                    <div>
                      <div className="font-medium">{title}</div>
                      <div className="text-sm text-zinc-500">{title}</div>
                    </div>
                    <div className="font-bold text-green-500">+ 100 $</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </Container>
  );
}
