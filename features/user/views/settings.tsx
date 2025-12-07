'use client';

import { Modal } from '@/ui/primitives';
import React from 'react';
import { useSearchParam } from '@/hooks/use-search-param';
import { SearchParamsKey } from '@/lib/utils';
import { PrefsForm } from '../forms/prefs';
import { UserInfoView } from './user';
import { LogOutButton } from './ui/log-out-button';

export const SettingsView: React.FC = () => {
  const { remove, get } = useSearchParam(SearchParamsKey.settings);
  const isOpen = get() === 'true';

  return (
    <Modal
      title="Settings"
      isOpen={isOpen}
      onOpenChange={(value) => !value && remove()}
    >
      <UserInfoView />
      <PrefsForm />
      <LogOutButton />
    </Modal>
  );
};
