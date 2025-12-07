import { routes } from '@/lib/utils';
import { Button } from '@/ui/primitives';
import { Container, PiggyBank } from 'lucide-react';
import React from 'react';
import AnonButton from './views/ui/anon-button';

export const Landing: React.FC = async () => {
  return (
    <Container
      size="sm"
      className="text-center flex flex-col items-center min-h-screen justify-center"
    >
      <div className="mb-6 flex flex-col items-center">
        <PiggyBank strokeWidth={2} className="size-16 mb-4" />
        <h1 className="text-4xl font-bold ">Pig</h1>
        <p className="text-lg">monthly budget</p>
      </div>
      <p className="text-lg mb-4">
        Minimalistic web app for logging monthly expenses and income.
      </p>
      <div className="space-y-4 w-full max-w-[300px]">
        <Button href={routes.sign()} className="w-full">
          Sign in
        </Button>
        <AnonButton />
      </div>
    </Container>
  );
};
