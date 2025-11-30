'use client';

import { routes } from '@/lib/utils';
import { UnauthorizedError } from '@/types/errors';
import { Button, Container } from '@/ui/primitives';
import { redirect } from 'next/navigation';

interface IProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: IProps) {
  console.error(error);

  if (error instanceof UnauthorizedError) {
    redirect(routes.sign());
  }

  return (
    <Container>
      <div className="h-screen flex justify-center items-center flex-col gap-10 text-center">
        <div className="text-3xl font-bold">
          Oh, no!
          <br />
          Something is broken 😞
        </div>
        <p className="font-mono">{error.message}</p>
        <Button onClick={reset}>Try again</Button>
      </div>
    </Container>
  );
}
