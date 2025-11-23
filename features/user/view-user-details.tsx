'use client';
import { useSession } from '@/lib/auth/auth-client';
import React from 'react';

export const UserDetailsView: React.FC = ({}) => {
  const { data } = useSession();
  return (
    <div>
      <div>{data?.user.isAnonymous ? 'Demo session' : data?.user.email}</div>
    </div>
  );
};
