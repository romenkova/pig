'use client';

import { Modal } from '@/ui/primitives';
import React from 'react';
import { LogOutButton } from './ui/log-out-button';
import { useSearchParam } from '@/hooks/use-search-param';
import { SearchParamsKey } from '@/lib/utils';
import { PrefsForm } from './form-prefs';
import { UserInfo } from './entrypoint-user';

export const SettingsView: React.FC = () => {
  const { remove, get } = useSearchParam(SearchParamsKey.settings);
  const isOpen = get() === 'true';

  return (
    <Modal
      title="Settings"
      isOpen={isOpen}
      onOpenChange={(value) => !value && remove()}
    >
      <UserInfo />
      <PrefsForm />
      <LogOutButton />
    </Modal>
  );
};
