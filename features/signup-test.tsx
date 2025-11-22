'use client';

import { authClient, useSession } from '@/lib/auth/auth-client';
import { Button } from '@/ui';
import { useCallback } from 'react';

export const Signup: React.FC = ({}) => {
  const onSignUp = useCallback(async () => {
    const { data, error } = await authClient.signUp.email(
      {
        email: 'rita@mail.ru',
        password: 'Carrotyss2277',
        name: 'Rita',
        callbackURL: '/dashboard',
      },
      {
        onRequest: (ctx) => {
          console.log({ ctx });
          //show loading
        },
        onSuccess: (ctx) => {
          console.log({ ctx });
          //redirect to the dashboard or sign in page
        },
        onError: (ctx) => {
          console.log({ ctx });
        },
      }
    );

    console.log({ data, error });
  }, []);

  const { data } = useSession();
  console.log({ data });

  return <Button onClick={onSignUp}>signup</Button>;
};
