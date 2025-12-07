import { Auth } from '@/features/user/auth';
import { Container } from '@/ui/primitives';
import { Suspense } from 'react';

export default async function Sign() {
  return (
    <Suspense fallback={<>...</>}>
      <Container size="sm">
        <Auth />
      </Container>
    </Suspense>
  );
}
