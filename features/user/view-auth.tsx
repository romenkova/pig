'use client';
import React, { useState } from 'react';
import { AuthForm } from './form-auth';
import { Container } from '@/ui';
import { ConfirmForm } from './form-confirm';
import { useSearchParams } from 'next/navigation';

export const AuthView: React.FC = ({}) => {
  const [isSent, setIsSent] = useState(false);

  const searchParams = useSearchParams();
  const emailFromUrl = searchParams.get('email');
  const [email, setEmail] = useState(decodeURIComponent(emailFromUrl ?? ''));

  return (
    <Container size="sm">
      {isSent ? (
        <ConfirmForm email={email} />
      ) : (
        <AuthForm
          onSent={(email) => {
            setIsSent(true);
            setEmail(email);
          }}
        />
      )}
    </Container>
  );
};
