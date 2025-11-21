import {
  Item,
  ItemActions,
  ItemContent,
  ItemTitle,
} from '@/components/ui/item';
import { prisma } from '@/lib/prisma';
import { Settings2Icon } from 'lucide-react';

export default async function Home() {
  const posts = await prisma.post.findMany();

  return (
    <main className="py-4 space-y-2">
      {posts.map(({ id, title }) => (
        <Item variant="outline" size="sm" key={id}>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
          </ItemContent>
          <ItemActions>
            <Settings2Icon className="size-4" />
          </ItemActions>
        </Item>
      ))}
    </main>
  );
}
