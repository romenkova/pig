import { Container } from '@/ui';
import { routes } from '@/lib/utils';
import Link from 'next/link';

export default async function Home() {
  return (
    <>
      <Container size="sm">
        <div>homepage</div>
        <Link className="underline" href={routes.currentMonth()}>
          to current mo
        </Link>
      </Container>
    </>
  );
}
