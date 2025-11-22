'use client';
import React, { useState } from 'react';
import { AuthForm } from './form-auth';
import { Container } from '@/ui';
import { ConfirmForm } from './form-confirm';
import { useSearchParams } from 'next/navigation';

export const AuthView: React.FC = ({}) => {
  const [isSent, setIsSent] = useState(false);
  const searchParams = useSearchParams();

  const email = searchParams.get('email');

  return (
    <Container size="sm">
      {isSent ? (
        <ConfirmForm email={email ?? 'rita.romenkova@gmail.com'} />
      ) : (
        <AuthForm onSent={() => setIsSent(true)} />
      )}
    </Container>
  );
};
