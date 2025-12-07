'use client';
import React, { useState } from 'react';
import { AuthForm } from '../forms/auth';
import { Container } from '@/ui/primitives';
import { ConfirmForm } from '../forms/confirm';
import { useSearchParams } from 'next/navigation';

export const AuthView: React.FC = () => {
  const [isSent, setIsSent] = useState(false);

  const searchParams = useSearchParams();
  const emailFromUrl = searchParams.get('email');
  const [email, setEmail] = useState(decodeURIComponent(emailFromUrl ?? ''));

  return (
    <Container size="sm" className="h-[50vh] flex items-center">
      <div className="space-y-4">
        {isSent ? (
          <>
            <h1 className="text-2xl font-bold dark:text-neutral-100">
              Confirm email
            </h1>
            <p className="text-primary-500">
              We have sent code to {email}.<br />
              Please input code from the email below:
            </p>
            <ConfirmForm email={email} />
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold dark:text-neutral-100">
              Sign In
            </h1>
            <p className="text-primary-500">
              We will send one-time-code to that email.
            </p>
            <AuthForm
              onSent={(email) => {
                setIsSent(true);
                setEmail(email);
              }}
            />
          </>
        )}
      </div>
    </Container>
  );
};
