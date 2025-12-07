'use client';

import { useAuth } from '@/context/auth-context';
import { Input } from '@/ui/primitives';

export const UserInfoView = () => {
  const { email } = useAuth();

  return (
    <div className="pb-4">
      <Input disabled label="Email" value={email} />
    </div>
  );
};
