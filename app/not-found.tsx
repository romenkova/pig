'use client';

import { Button, Container } from '@/ui/primitives';

export default function NotFound() {
  return (
    <Container>
      <div className="h-screen flex justify-center items-center flex-col gap-10 text-center">
        <div className="text-3xl font-bold">
          Oh, no!
          <br />
          Page is not found 😞
        </div>
        <p className="font-mono">404</p>
        <Button href="/">Go back</Button>
      </div>
    </Container>
  );
}
